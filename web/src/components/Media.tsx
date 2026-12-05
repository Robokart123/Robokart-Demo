import { cn } from '../lib/utils'
import { poster as posterOf, vid } from '../lib/media'
import type { RefObject } from 'react'

type Props = {
  /** Video clip name in /public/video (without extension). */
  video?: string
  /** Image path, used as poster (or alone when there is no video). */
  image?: string
  alt: string
  className?: string
  videoRef?: RefObject<HTMLVideoElement | null>
  playing?: boolean
  autoPlay?: boolean
  showBadge?: boolean
  eager?: boolean
  /** CSS object-position for the poster/image, e.g. 'top'. */
  position?: string
}

/** Poster image that cross-fades into a muted looping clip when `playing` (or autoPlay). */
export function Media({ video, image, alt, className, videoRef, playing, autoPlay, showBadge = true, eager, position }: Props) {
  const src = image ?? (video ? posterOf(video) : '')
  return (
    <div className={cn('media', className)} data-playing={autoPlay || playing ? 'true' : 'false'}>
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" style={position ? { objectPosition: position } : undefined} />
      {video && (
        <video ref={videoRef} src={vid(video)} muted loop playsInline preload={autoPlay ? 'auto' : 'none'}
          autoPlay={autoPlay} aria-hidden="true" tabIndex={-1} />
      )}
      {video && showBadge && (
        <span className={cn('live-dot absolute left-3 top-3 z-[1] transition duration-500', playing || autoPlay ? 'opacity-100' : 'opacity-0')}>Live</span>
      )}
    </div>
  )
}
