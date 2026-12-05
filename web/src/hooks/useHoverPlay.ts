import { useCallback, useRef, useState } from 'react'

/** Plays a muted <video> while its trigger element is hovered or focused; resets on leave. */
export function useHoverPlay() {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const play = useCallback(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    v.play().then(() => setPlaying(true)).catch(() => {})
  }, [])
  const stop = useCallback(() => {
    const v = ref.current
    setPlaying(false)
    if (!v) return
    v.pause()
    window.setTimeout(() => { if (v.paused) v.currentTime = 0 }, 500)
  }, [])
  const bind = { onMouseEnter: play, onMouseLeave: stop, onFocus: play, onBlur: stop }
  return { ref, playing, bind, play, stop }
}
