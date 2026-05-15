/**
 * Generates icon-192.png and icon-512.png into public/ using only Node.js
 * built-in modules (zlib + Buffer). No external packages required.
 *
 * Design: indigo (#4f46e5) background with 5 white soundwave bars.
 */

import { deflateSync } from 'zlib'
import { writeFileSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dir = dirname(fileURLToPath(import.meta.url))
const PUBLIC = join(__dir, '..', 'public')

// ─── CRC32 (required by PNG spec for every chunk) ────────────────────────────
const CRC_TABLE = new Uint32Array(256)
for (let n = 0; n < 256; n++) {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  CRC_TABLE[n] = c
}
function crc32(buf) {
  let c = 0xffffffff
  for (const b of buf) c = (c >>> 8) ^ CRC_TABLE[(c ^ b) & 0xff]
  return (c ^ 0xffffffff) >>> 0
}

// ─── PNG helpers ─────────────────────────────────────────────────────────────
function chunk(type, data) {
  const typeBytes = Buffer.from(type, 'ascii')
  const lenBuf = Buffer.alloc(4)
  lenBuf.writeUInt32BE(data.length)
  const crcInput = Buffer.concat([typeBytes, data])
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc32(crcInput))
  return Buffer.concat([lenBuf, typeBytes, data, crcBuf])
}

function makePNG(size, drawPixel) {
  // IHDR
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(size, 0)
  ihdr.writeUInt32BE(size, 4)
  ihdr[8] = 8  // bit depth
  ihdr[9] = 2  // RGB

  // Raw scanlines: 1 filter byte + 3 bytes per pixel
  const raw = Buffer.alloc(size * (1 + size * 3))
  let pos = 0
  for (let y = 0; y < size; y++) {
    raw[pos++] = 0 // filter: None
    for (let x = 0; x < size; x++) {
      const [r, g, b] = drawPixel(x, y, size)
      raw[pos++] = r
      raw[pos++] = g
      raw[pos++] = b
    }
  }

  const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])
  return Buffer.concat([
    PNG_SIG,
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// ─── Icon pixel function ──────────────────────────────────────────────────────
const BG  = [79, 70, 229]   // #4f46e5 indigo
const FG  = [255, 255, 255] // white

function drawIcon(x, y, size) {
  const s = size / 192 // scale factor relative to 192px design

  // 5 bars defined in the 192px coordinate space
  const bars = [
    { x1: 30, x2: 47, y1: 76, y2: 115 },
    { x1: 58, x2: 75, y1: 58, y2: 133 },
    { x1: 86, x2: 103, y1: 66, y2: 125 },
    { x1: 114, x2: 131, y1: 80, y2: 111 },
    { x1: 142, x2: 159, y1: 62, y2: 129 },
  ]

  // Scale coordinates to current size
  const px = x / s
  const py = y / s

  for (const b of bars) {
    if (px >= b.x1 && px <= b.x2 && py >= b.y1 && py <= b.y2) return FG
  }
  return BG
}

// ─── Generate both icons ──────────────────────────────────────────────────────
for (const size of [192, 512]) {
  const buf = makePNG(size, drawIcon)
  const out = join(PUBLIC, `icon-${size}.png`)
  writeFileSync(out, buf)
  console.log(`  wrote ${out}  (${buf.length} bytes)`)
}
console.log('Icons generated.')
