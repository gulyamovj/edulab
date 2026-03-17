import { useEffect, useRef } from 'react'
import {
  MediaController,
  MediaControlBar,
  MediaTimeRange,
  MediaTimeDisplay,
  MediaVolumeRange,
  MediaPlaybackRateButton,
  MediaPlayButton,
  MediaSeekBackwardButton,
  MediaSeekForwardButton,
  MediaMuteButton,
  MediaFullscreenButton,
  MediaPipButton,
} from 'media-chrome/react'

interface OnProgressProps {
  played: number
  playedSeconds: number
  loaded: number
  loadedSeconds: number
}

interface VideoPlayerProps {
  src?: string
  seekOffset?: number
  progressIntervalMs?: number
  onReady?: () => void
  onStart?: () => void
  onPlay?: () => void
  onPause?: () => void
  onEnded?: () => void
  onError?: (error: Error | Event) => void
  onProgress?: (state: OnProgressProps) => void
  onDuration?: (duration: number) => void
  onSeek?: (seconds: number) => void
}

export function VideoPlayer({
  src,
  seekOffset = 10,
  progressIntervalMs = 250,
  onReady,
  onStart,
  onPlay,
  onPause,
  onEnded,
  onError,
  onProgress,
  onDuration,
  onSeek,
}: VideoPlayerProps = {}) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hasStartedRef = useRef(false)
  const lastProgressEmitRef = useRef(0)
  const devVideoSrc = 'https://videos.pexels.com/video-files/20422317/20422317-hd_1920_1080_25fps.mp4'
  const videoSrc = import.meta.env.PROD ? src : devVideoSrc

  useEffect(() => {
    hasStartedRef.current = false
    lastProgressEmitRef.current = 0
  }, [videoSrc])

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const emitProgress = (force = false) => {
      const duration = video.duration
      if (!onProgress || !Number.isFinite(duration) || duration <= 0) return

      const now = performance.now()
      if (!force && now - lastProgressEmitRef.current < progressIntervalMs) return
      lastProgressEmitRef.current = now

      const currentTime = video.currentTime
      const bufferedEnd = video.buffered.length > 0 ? video.buffered.end(video.buffered.length - 1) : 0
      const safeBufferedEnd = Number.isFinite(bufferedEnd) ? bufferedEnd : 0

      onProgress({
        played: Math.min(1, Math.max(0, currentTime / duration)),
        playedSeconds: currentTime,
        loaded: Math.min(1, Math.max(0, safeBufferedEnd / duration)),
        loadedSeconds: safeBufferedEnd,
      })
    }

    const handleTimeUpdate = () => {
      emitProgress()
    }

    const handleLoadedMetadata = () => {
      const dur = video.duration
      if (onDuration) {
        onDuration(dur)
      }
      if (onReady) {
        onReady()
      }
      emitProgress(true)
    }

    const handlePlay = () => {
      if (!hasStartedRef.current) {
        hasStartedRef.current = true
        if (onStart) {
          onStart()
        }
      }

      if (onPlay) {
        onPlay()
      }
    }

    const handlePause = () => {
      if (onPause) {
        onPause()
      }
    }

    const handleEnded = () => {
      emitProgress(true)
      if (onEnded) {
        onEnded()
      }
    }

    const handleError = (e: Event) => {
      if (onError) {
        onError(e)
      }
    }

    const handleSeeking = () => {
      if (onSeek) {
        onSeek(video.currentTime)
      }
    }

    const handleSeeked = () => {
      emitProgress(true)
    }

    const handleProgress = () => {
      emitProgress()
    }

    video.addEventListener('timeupdate', handleTimeUpdate)
    video.addEventListener('progress', handleProgress)
    video.addEventListener('loadedmetadata', handleLoadedMetadata)
    video.addEventListener('play', handlePlay)
    video.addEventListener('pause', handlePause)
    video.addEventListener('ended', handleEnded)
    video.addEventListener('error', handleError)
    video.addEventListener('seeking', handleSeeking)
    video.addEventListener('seeked', handleSeeked)

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate)
      video.removeEventListener('progress', handleProgress)
      video.removeEventListener('loadedmetadata', handleLoadedMetadata)
      video.removeEventListener('play', handlePlay)
      video.removeEventListener('pause', handlePause)
      video.removeEventListener('ended', handleEnded)
      video.removeEventListener('error', handleError)
      video.removeEventListener('seeking', handleSeeking)
      video.removeEventListener('seeked', handleSeeked)
    }
  }, [onProgress, onReady, onStart, onPlay, onPause, onEnded, onError, onDuration, onSeek, progressIntervalMs])

  return (
    <MediaController
      noAutohide
      className='block aspect-video h-full max-h-full w-full overflow-hidden rounded-lg bg-[--background-surface-3]'
    >
      <video
        ref={videoRef}
        slot='media'
        src={videoSrc}
        className='h-full w-full object-contain'
        playsInline
        preload='metadata'
      />

      <MediaControlBar>
        <MediaPlayButton />
        <MediaSeekBackwardButton seekOffset={seekOffset} />
        <MediaSeekForwardButton seekOffset={seekOffset} />
        <MediaTimeRange />
        <MediaTimeDisplay showDuration />
        <MediaMuteButton />
        <MediaVolumeRange />
        <MediaPlaybackRateButton />
        <MediaPipButton />
        <MediaFullscreenButton />
      </MediaControlBar>
    </MediaController>
  )
}

export default VideoPlayer
