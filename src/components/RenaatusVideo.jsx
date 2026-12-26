import { useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'
import RenaatusImage from './RenaatusImage'
import { publicAsset } from '../utils/publicAsset'

export default function RenaatusVideo({
  src,
  sources,
  poster = '/images/film/aerial-context.jpg',
  controls = false,
  autoPlay = false,
  muted = true,
  loop = false,
  className,
  fallbackAlt = 'Renaatus architectural view',
  audioAvailable = false,
}) {
  const [failed, setFailed] = useState(false)
  const posterUrl = publicAsset(poster)
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(muted)
  const [volume, setVolume] = useState(0.75)

  useEffect(() => {
    if (!videoRef.current) return
    videoRef.current.muted = isMuted
    videoRef.current.volume = volume
  }, [isMuted, volume])

  if (failed) {
    return (
      <RenaatusImage
        src={posterUrl}
        alt={fallbackAlt}
        loading="eager"
        className={className}
      />
    )
  }

  const togglePlay = async () => {
    if (!videoRef.current) return
    if (videoRef.current.paused) {
      await videoRef.current.play()
    } else {
      videoRef.current.pause()
    }
  }

  const toggleSound = () => {
    if (!audioAvailable) return
    setIsMuted((current) => !current)
  }

  const updateVolume = (event) => {
    if (!audioAvailable) return
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)
    if (nextVolume > 0) setIsMuted(false)
  }

  return (
    <div className={`renaatus-video ${controls ? 'has-controls' : ''}`}>
      <video
        ref={videoRef}
        className={className}
        poster={posterUrl}
        autoPlay={autoPlay}
        muted={isMuted}
        loop={loop}
        playsInline
        preload={autoPlay ? 'metadata' : 'none'}
        onError={() => setFailed(true)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        aria-label={controls ? 'Renaatus video' : undefined}
        aria-hidden={!controls}
      >
        {sources?.map((source) => (
          <source key={source.src} src={publicAsset(source.src)} media={source.media} type="video/mp4" />
        ))}
        {!sources && <source src={publicAsset(src)} type="video/mp4" />}
      </video>
      {controls && (
        <div className="renaatus-video__controls" aria-label="Video controls">
          <button type="button" onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'}>
            {playing ? <Pause /> : <Play />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={audioAvailable ? (isMuted ? 'Unmute video' : 'Mute video') : 'Audio unavailable'}
            disabled={!audioAvailable}
            title={audioAvailable ? 'Toggle sound' : 'This Renaatus video source has no audio track'}
          >
            {isMuted || !audioAvailable ? <VolumeX /> : <Volume2 />}
          </button>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={updateVolume}
            aria-label="Video volume"
            disabled={!audioAvailable}
          />
          {!audioAvailable && <span className="renaatus-video__no-audio">No audio track</span>}
        </div>
      )}
    </div>
  )
}
