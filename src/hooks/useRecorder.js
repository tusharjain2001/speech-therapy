import { useState, useRef, useCallback, useEffect } from 'react'

/**
 * Browser-native audio recording via MediaRecorder API.
 * No backend required — audio stays local (object URL).
 *
 * recState: 'idle' | 'requesting' | 'recording' | 'recorded' | 'error'
 */
export function useRecorder() {
  const [recState, setRecState] = useState('idle')
  const [audioUrl, setAudioUrl] = useState(null)

  const recorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const urlRef = useRef(null)

  const stopRecording = useCallback(() => {
    if (recorderRef.current?.state === 'recording') {
      recorderRef.current.stop()
    }
  }, [])

  const startRecording = useCallback(async () => {
    // Clean up previous recording URL
    if (urlRef.current) {
      URL.revokeObjectURL(urlRef.current)
      urlRef.current = null
    }
    setAudioUrl(null)
    chunksRef.current = []

    try {
      setRecState('requesting')
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      streamRef.current = stream

      const mimeType = MediaRecorder.isTypeSupported('audio/webm') ? 'audio/webm' : ''
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {})
      recorderRef.current = recorder

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mimeType || 'audio/ogg' })
        const url = URL.createObjectURL(blob)
        urlRef.current = url
        setAudioUrl(url)
        setRecState('recorded')
        stream.getTracks().forEach((t) => t.stop())
      }

      recorder.start()
      setRecState('recording')
    } catch {
      setRecState('error')
    }
  }, [])

  const toggle = useCallback(() => {
    if (recState === 'idle' || recState === 'recorded' || recState === 'error') {
      startRecording()
    } else if (recState === 'recording') {
      stopRecording()
    }
  }, [recState, startRecording, stopRecording])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
      streamRef.current?.getTracks().forEach((t) => t.stop())
      if (urlRef.current) URL.revokeObjectURL(urlRef.current)
    }
  }, [])

  return { recState, audioUrl, toggle, stopRecording }
}
