import { useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Download, Pause, Play } from 'lucide-react'
import BenchLayout from '../../components/BenchLayout'
import BenchTitle from '../../components/BenchTitle'
import tracks from '../../data/soundBench.json'
import './sound-bench.css'

const [deccanQueen, rajdhani, fTrain] = tracks

function clock(seconds) {
  const s = Math.round(seconds)
  return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0')
}

// Each bar is the relative RMS level of one equal slice of the original MP3.
function Waveform({ track, position, onSeek, onToggle }) {
  const gradient = useId()
  const progress = (100 * position / track.duration) + '%'
  return (
    <div className="waveform" style={{ '--progress': progress }}>
      <svg viewBox={`0 0 ${track.waveform.length * 4} 104`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={gradient}>
            <stop offset={progress} stopColor="var(--ink)" />
            <stop offset={progress} stopColor="var(--wave)" />
          </linearGradient>
        </defs>
        <path
          d={track.waveform.map((height, i) => `M${i * 4 + 2} ${52 - height / 2}v${height}`).join('')}
          stroke={`url(#${gradient})`} strokeWidth="2.6" strokeLinecap="round"
        />
      </svg>
      <input
        type="range" min="0" max={track.duration} step="any" value={position}
        aria-label={`Seek in ${track.title}`}
        aria-valuetext={`${clock(position)} of ${clock(track.duration)}`}
        onChange={e => onSeek(e.target.valueAsNumber)}
        onKeyDown={e => {
          if (e.key === ' ') {
            e.preventDefault()
            if (!e.repeat) onToggle()
          }
        }}
      />
    </div>
  )
}

function Recording({ track, active }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [position, setPosition] = useState(0)
  const [error, setError] = useState(false)
  const url = '/sound-bench/' + track.file
  const action = (playing ? 'Pause ' : 'Play ') + track.title

  function seek(time) {
    ref.current.currentTime = time
    setPosition(time)
  }

  function toggle() {
    const audio = ref.current
    if (!audio.paused) {
      audio.pause()
      return
    }
    active.current?.pause()
    active.current = audio
    if (error) audio.load()
    setError(false)
    audio.play().catch(e => {
      if (e.name !== 'AbortError') setError(true)
    })
  }

  return (
    <section aria-label={track.title} className="player" style={{ '--ink': track.color }}>
      <img src={'/sound-bench/' + track.cover} alt="" width="120" height="120" />
      <div className="details">
        <h2>{track.title}</h2>
        <p>{track.station} <span aria-hidden="true">·</span> {track.language}</p>
      </div>
      <div className="controls">
        <audio
          ref={ref} preload="metadata" src={url}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={e => setPosition(Math.min(e.currentTarget.currentTime, track.duration))}
          onEnded={() => seek(0)}
          onError={() => setError(true)}
        />
        <button type="button" onClick={toggle} aria-label={action} title={action}>
          {playing
            ? <Pause size={17} fill="currentColor" aria-hidden="true" />
            : <Play size={18} fill="currentColor" className="ml-0.5" aria-hidden="true" />}
        </button>
        <Waveform track={track} position={position} onSeek={seek} onToggle={toggle} />
        <span className="time">{clock(position)} <span>/ {clock(track.duration)}</span></span>
      </div>
      <a href={url} download className="download" aria-label={`Download ${track.title} MP3`} title="Download MP3">
        <Download size={19} aria-hidden="true" />
      </a>
      {error && <p role="alert">Playback failed. Try again or download the MP3.</p>}
    </section>
  )
}

export default function SoundBench() {
  const active = useRef(null)
  useEffect(() => () => { active.current?.pause() }, [])

  return (
    <BenchLayout>
      <main className="sound-bench antialiased">
        <div className="mx-auto max-w-[900px] px-4 pb-5 pt-20 sm:px-7 sm:pb-16 sm:pt-24 md:px-10">
          <Link to="/benchmarks" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted hover:text-dark-text sm:mb-6">
            <span aria-hidden="true">←</span> Back to Benchmarks
          </Link>
          <header>
            <BenchTitle id="sound-bench" />
          </header>
          {/* Vivek's write-up, condensed from his dictation. Each clip follows its own paragraph. */}
          <div className="mt-4 text-[17px] leading-[1.7]">
            <p>
              OpenAI just announced “audio generation” in ChatGPT and Codex. I usually use ElevenLabs for that, so I was curious what OpenAI’s own sound model could do. I thought a very fun benchmark would be train announcements, because I’m really into the New York City subway and some Indian trains, and their announcements have nuances.
            </p>
            <p>
              So, can OpenAI Sound capture those nuances? On the F train from Roosevelt Island to Lexington Avenue, you have the “stand clear of the closing doors”, the doors shutting, the beep, the electric sound of the train picking up speed and slowing down, the compartments rattling and swaying through the tunnel, the air whooshing past, and even the “MTA is hiring” announcement. It nailed all of those details, which is super impressive.
            </p>
            <Recording track={fTrain} active={active} />
            <p>
              The Indian trains test a different language and accent. The Deccan Queen announcement, in Marathi, has its own tone modulation, style and structure: the train number, where it is coming from, the platform number. Then there is the horn, the train coming into the station and the ambient sound on the platform.
            </p>
            <Recording track={deccanQueen} active={active} />
            <p>
              The Rajdhani announcement is in Hindi, with a slightly different tonality. There are still subtle differences between Hindi and Marathi, like the regional context. It struggled a little with both, but it was still very impressive.
            </p>
            <Recording track={rajdhani} active={active} />
          </div>
        </div>
      </main>
    </BenchLayout>
  )
}
