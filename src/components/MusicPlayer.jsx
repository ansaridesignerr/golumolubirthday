import { useEffect, useRef, useState } from 'react'
import { Music2, VolumeX } from 'lucide-react'
import song from '../assets/song.mp3'

// Background song. Browsers block autoplay, so it starts on the visitor's first tap/click/key press.
export default function MusicPlayer() {
  const audio = useRef(null)
  const userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [hint, setHint] = useState(true)

  const play = () => audio.current?.play().then(() => { setPlaying(true); setHint(false) }).catch(() => {})

  useEffect(() => {
    const a = audio.current
    a.volume = 0.6
    play() // works only if the browser allows autoplay
    const first = () => { if (!userPaused.current) play(); off() }
    const off = () => ['pointerdown', 'touchend', 'keydown'].forEach(e => window.removeEventListener(e, first))
    ;['pointerdown', 'touchend', 'keydown'].forEach(e => window.addEventListener(e, first, { passive: true }))
    const sync = () => setPlaying(!a.paused)
    a.addEventListener('play', sync); a.addEventListener('pause', sync)
    return () => { off(); a.removeEventListener('play', sync); a.removeEventListener('pause', sync) }
  }, [])

  const toggle = e => {
    e.stopPropagation()
    const a = audio.current
    if (a.paused) { userPaused.current = false; play() } else { userPaused.current = true; a.pause(); setHint(false) }
  }

  return (
    <>
      <audio ref={audio} src={song} loop preload="auto" />
      {hint && !playing && <div className="music-hint">Tap anywhere to play our song ♪</div>}
      <button className={`music-btn ${playing ? 'on' : ''}`} onClick={toggle} aria-label={playing ? 'Pause music' : 'Play music'}>
        {playing ? <Music2 size={22} /> : <VolumeX size={22} />}
      </button>
    </>
  )
}
