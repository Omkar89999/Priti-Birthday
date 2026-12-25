import { useEffect, useRef, useState } from 'react'
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'

const TARGET_VOLUME = 0.55

function fadeVolume(audio, from, to, duration, onDone) {
  const start = performance.now()
  const timer = window.setInterval(() => {
    const t = Math.min(1, Math.max(0, (performance.now() - start) / duration))
    audio.volume = Math.min(1, Math.max(0, from + (to - from) * t))
    if (t >= 1) {
      window.clearInterval(timer)
      audio.volume = to
      onDone?.()
    }
  }, 40)

  const safety = window.setTimeout(() => {
    audio.volume = to
  }, duration + 80)

  return () => {
    window.clearInterval(timer)
    window.clearTimeout(safety)
  }
}

export default function MusicPlayer({ active }) {
  const audioRef = useRef(null)
  const fadeCancel = useRef(null)
  const startedRef = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [available, setAvailable] = useState(true)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined

    const onError = () => {
      setAvailable(false)
      setPlaying(false)
    }

    audio.volume = 0
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('error', onError)
      fadeCancel.current?.()
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !available) return undefined

    if (active && !startedRef.current) {
      startedRef.current = true
      audio
        .play()
        .then(() => {
          setPlaying(true)
          fadeCancel.current?.()
          fadeCancel.current = fadeVolume(audio, 0, TARGET_VOLUME, 900)
        })
        .catch(() => {
          startedRef.current = false
          setPlaying(false)
        })
    }

    if (!active && startedRef.current) {
      startedRef.current = false
      fadeCancel.current?.()
      fadeCancel.current = fadeVolume(audio, audio.volume, 0, 500, () => {
        audio.pause()
        audio.currentTime = 0
        setPlaying(false)
      })
    }

    return undefined
  }, [active, available])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio || !available) return

    fadeCancel.current?.()
    if (playing) {
      fadeCancel.current = fadeVolume(audio, audio.volume, 0, 400, () => {
        audio.pause()
        setPlaying(false)
      })
      return
    }

    try {
      await audio.play()
      setPlaying(true)
      fadeCancel.current = fadeVolume(audio, 0, muted ? 0 : TARGET_VOLUME, 700)
    } catch {
      setPlaying(false)
    }
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    const next = !muted
    setMuted(next)
    audio.muted = next
  }

  return (
    <>
      <audio ref={audioRef} src={birthdayData.musicSrc} loop preload="auto" />
      {active ? (
        <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full glass px-2 py-2 shadow-lg">
          <span className="ml-2 hidden text-rose-gold sm:inline" aria-hidden="true">
            <Music size={18} />
          </span>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-deep-rose"
            onClick={togglePlay}
            aria-label={playing ? 'Pause music' : 'Play music'}
            disabled={!available}
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-blush text-deep-rose"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute music' : 'Mute music'}
            disabled={!available}
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          {!available ? <span className="sr-only">Background music is unavailable.</span> : null}
        </div>
      ) : null}
    </>
  )
}
