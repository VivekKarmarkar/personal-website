import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight, AudioLines, ChevronDown, Copy, Download, Info, Pause, Play, Repeat, SkipBack, SkipForward, X,
} from 'lucide-react'
import BenchLayout from '../../components/BenchLayout'
import ResolutionNotice from '../../components/ResolutionNotice'
import tracks from '../../data/audioBench.json'
import './audio-bench.css'

// Native port of the Audio Bench website (github.com/VivekKarmarkar/audio-bench, session-1/index.html).
// Its text, measurements and drawing code are carried over; the recordings are its three MP3 samples.

const article = 'https://medium.com/@vivek-karmarkar/gpt-astra-6-3-audio-understanding-e35c515be8f6'

const clock = t => '0:' + Math.max(t, 0).toFixed(2).padStart(5, '0')
const textOf = track => track.transcript.map(phrase => phrase[2]).join(' ')
const covers = tracks.map((_, i) => artwork(i))
const allTranscripts = 'data:text/plain;charset=utf-8,' +
  encodeURIComponent(tracks.map(t => t.file + '\n' + textOf(t)).join('\n\n') + '\n')
const totalLength = tracks.reduce((sum, t) => sum + t.duration, 0).toFixed(2)

// The three cover prints are decorative. Only the timeline encodes audio data.
function artwork(which) {
  const { sin, cos, PI } = Math
  const n = [82, 96, 88][which]
  const lines = []
  for (let k = 0; k < n; k++) {
    const t = k / n * 2 * PI
    let x, y, a, b, r
    if (which === 0) {
      x = 150 + 51 * cos(t); y = 150 + 43 * sin(t)
      a = 78 + 21 * sin(2 * t + .6); b = 39 + 23 * cos(t * 2); r = 55 + 180 * t / PI
    } else if (which === 1) {
      x = 150 + 58 * cos(t); y = 150 + 16 * sin(2 * t)
      a = 53 + 24 * cos(2 * t); b = 75 + 36 * sin(3 * t); r = 17 + 57 * cos(t)
    } else {
      x = 150 + 40 * cos(t); y = 150 + 46 * sin(2 * t)
      a = 81 + 24 * sin(2 * t); b = 31 + 12 * sin(t); r = -30 + 90 * t / PI
    }
    lines.push(
      <ellipse key={k} rx={a.toFixed(1)} ry={b.toFixed(1)}
        transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`} />
    )
  }
  const fit = ['', 'translate(20 8) scale(.87)', 'translate(-7 -12) scale(.95)'][which]
  return (
    <svg viewBox="0 0 300 300" fill="none" stroke="#141813" strokeWidth="1.48" aria-hidden="true">
      <g transform={`${fit} rotate(-23 150 150)`}>{lines}</g>
      <path strokeWidth="1.5" d="M15 21h12m-6-6v12M273 21h12m-6-6v12M15 279h12m-6-6v12M273 279h12m-6-6v12" />
    </svg>
  )
}

// The path is static at each size. Playback only changes the color split.
function drawGraph(canvas, cursor, seek, track, mode, time, cache) {
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w || !h) return
  const scale = Math.min(window.devicePixelRatio || 1, 3)
  const ctx = canvas.getContext('2d')
  const key = [track.file, mode, w, h, scale].join('/')
  const { peaks, ink, pitch, duration } = track
  const axis = mode === 'pitch' ? 50 : 0
  const width = w - axis
  const progress = Math.min(1, time / duration)
  const y = f => h - 7 - (f - 60) / 370 * (h - 14)
  cursor.style.left = progress * width + 'px'

  if (key !== cache.key) {
    cache.key = key
    canvas.width = Math.round(w * scale)
    canvas.height = Math.round(h * scale)
    seek.style.width = axis ? `calc(100% - ${axis}px)` : '100%'
    ctx.scale(scale, scale)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    const trace = new Path2D()
    if (mode === 'wave') {
      const count = Math.floor(w / (w < 480 ? 3.1 : 4.4)), step = w / count
      cache.penWidth = step * .63
      for (let i = 0; i < count; i++) {
        const from = Math.floor(i / count * duration * 300), to = Math.ceil((i + 1) / count * duration * 300)
        const peak = Math.max(0, ...peaks.slice(from, to)) / 255
        const x = (i + .5) * step, bar = Math.max(.35, Math.pow(peak, .68) * (h * .465))
        trace.moveTo(x, h / 2 - bar)
        trace.lineTo(x, h / 2 + bar)
      }
    } else {
      cache.penWidth = 2.6
      pitch.forEach((f, i) => {
        if (!f) return
        const x = (i + .5) * .01 / duration * width, prev = pitch[i - 1]
        if (prev && Math.abs(Math.log2(f / prev)) < .30) trace.lineTo(x, y(f))
        else trace.moveTo(x, y(f))
      })
    }
    cache.trace = trace
  }

  ctx.clearRect(0, 0, w, h)
  if (mode === 'pitch') {
    ctx.font = '11px monospace'
    ctx.textAlign = 'right'
    ctx.textBaseline = 'middle'
    for (const f of h > 95 ? [100, 200, 300, 400] : [100, 225, 350]) {
      ctx.fillStyle = '#c1c7bc'
      ctx.fillText(f + ' Hz', w, y(f))
      ctx.fillStyle = '#ffffff28'
      ctx.fillRect(0, y(f), width, 1)
    }
  }
  ctx.lineWidth = cache.penWidth
  const fill = ctx.createLinearGradient(0, 0, width, 0)
  const split = progress || 1
  fill.addColorStop(0, ink)
  fill.addColorStop(split, ink)
  fill.addColorStop(split, axis ? '#adb2a9' : '#767b73')
  ctx.strokeStyle = fill
  ctx.stroke(cache.trace)
}

function PitchIcon(props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path d="M2 16c4 0 4-11 8-11s4 14 8 14q3 0 4-8" /></svg>
}

function Player() {
  const [index, setIndex] = useState(0)
  const [mode, setMode] = useState('wave')
  const [playing, setPlaying] = useState(false)
  const [excerpt, setExcerpt] = useState(-1)
  const [rate, setRate] = useState(1)
  const [loop, setLoop] = useState(false)
  const [failed, setFailed] = useState(false)
  const [copied, setCopied] = useState('Copy')
  const [tip, setTip] = useState(null)

  const track = tracks[index]
  const audio = useRef(null)
  const seek = useRef(null)
  const canvas = useRef(null)
  const cursor = useRef(null)
  const position = useRef(null)
  const words = useRef(null)
  const guide = useRef(null)
  const copyTimer = useRef(0)
  const graphCache = useRef({})
  // Read by the animation frame, so it must not wait for a render.
  const stopAt = useRef(Infinity)

  // Runs every frame during playback, so it writes to the DOM directly.
  const paint = useCallback(() => {
    if (!audio.current) return
    const time = audio.current.currentTime, t = Math.min(time, track.duration)
    seek.current.value = t
    seek.current.setAttribute('aria-valuetext', `${t.toFixed(2)} seconds of ${track.duration.toFixed(2)}`)
    position.current.textContent = clock(t)
    for (const word of words.current.querySelectorAll('[data-start]')) {
      word.classList.toggle('current', time >= +word.dataset.start && time < +word.dataset.end && !audio.current.ended)
    }
    drawGraph(canvas.current, cursor.current, seek.current, track, mode, time, graphCache.current)
  }, [track, mode])

  useEffect(() => {
    paint()
    const observer = new ResizeObserver(paint)
    observer.observe(canvas.current)
    return () => observer.disconnect()
  }, [paint])

  const pause = useCallback(() => {
    audio.current.pause()
    stopAt.current = Infinity
    setPlaying(false)
    setExcerpt(-1)
  }, [])

  useEffect(() => {
    if (!playing) return
    let frame
    const tick = () => {
      if (audio.current.currentTime >= stopAt.current) pause()
      paint()
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [playing, paint, pause])

  useEffect(() => () => clearTimeout(copyTimer.current), [])

  const startAt = (time, note = -1) => {
    const player = audio.current
    stopAt.current = note < 0 ? Infinity : tracks[index].notes[note][1]
    setExcerpt(note)
    setFailed(false)
    player.loop = note < 0 && loop
    player.currentTime = Math.max(0, time)
    play()
  }

  const play = () => {
    audio.current.play().catch(err => {
      if (err.name === 'AbortError') return
      setFailed(true)
      pause()
    })
  }

  const togglePlayback = () => {
    const player = audio.current
    if (!player.paused) return pause()
    startAt(player.ended || player.currentTime >= track.duration - .03 ? 0 : player.currentTime)
  }

  const selectTrack = (next, autoplay) => {
    const to = (next + tracks.length) % tracks.length
    const player = audio.current
    pause()
    setFailed(false)
    setCopied('Copy')
    setTip(null)
    setIndex(to)
    // Set here, inside the tap, because phones only allow playback that starts from one.
    player.src = `/audio-bench/${tracks[to].file}`
    player.defaultPlaybackRate = player.playbackRate = rate
    player.loop = loop
    if (autoplay) play()
  }

  // Space plays and pauses unless a control has the focus.
  const toggleRef = useRef(togglePlayback)
  useEffect(() => { toggleRef.current = togglePlayback })
  useEffect(() => {
    const onKey = e => {
      if (!e.repeat && e.code === 'Space' && e.target === document.body && !guide.current.open) {
        e.preventDefault()
        toggleRef.current()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  const seekTo = time => {
    stopAt.current = Infinity
    setExcerpt(-1)
    audio.current.currentTime = Math.min(Math.max(0, time), track.duration)
    audio.current.loop = loop
    paint()
  }

  const showTip = e => {
    if (e.pointerType === 'touch') return
    const rect = seek.current.getBoundingClientRect()
    const x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const t = x * track.duration, hz = track.pitch[Math.floor(100 * t)]
    setTip({
      text: clock(t) + (mode === 'pitch' ? (hz ? ` · ${hz} Hz` : ' · —') : ''),
      left: Math.max(65, Math.min(rect.width - 65, x * rect.width)),
    })
  }

  const copyTranscript = async () => {
    try {
      await navigator.clipboard.writeText(textOf(track))
      setCopied('Copied')
    } catch {
      const range = document.createRange()
      range.selectNodeContents(words.current)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      setCopied('Text selected')
    }
    clearTimeout(copyTimer.current)
    copyTimer.current = setTimeout(() => setCopied('Copy'), 1600)
  }

  const closeOnBackdrop = e => {
    const r = guide.current.getBoundingClientRect()
    if (e.target === guide.current && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
      guide.current.close()
    }
  }

  const wordCount = textOf(track).split(' ').length

  return (
    <div style={{ '--ink': track.ink }}>
      {/* Exercise introduction */}
      <section aria-labelledby="ab-exercise" className="mt-10">
        <div className="flex items-start justify-between gap-4">
          <h2 id="ab-exercise" className="heading" style={{ fontSize: 'clamp(23px,2.2vw,29px)', lineHeight: 1.18, textWrap: 'balance' }}>
            Testing <span className="whitespace-nowrap">GPT-Astra-6.3’s</span> audio understanding
          </h2>
          <div className="flex flex-shrink-0 items-center gap-2 sm:gap-4">
            <button onClick={() => guide.current.showModal()} className="action flex items-center justify-center gap-2" aria-label="Analysis method" title="Analysis method">
              <Info className="icon" /><span className="hidden sm:inline">Method</span>
            </button>
            <a id="ab-download" href={allTranscripts} download="audio-bench-session-1-cdx.txt" className="action flex items-center justify-center gap-2" aria-label="Download all three transcripts" title="Download all three transcripts">
              <Download className="icon" /><span className="hidden sm:inline">Transcripts</span>
            </a>
          </div>
        </div>
        <p style={{ maxWidth: '82ch', marginTop: 9, fontSize: 'clamp(15px,1.35vw,17px)', color: 'var(--body)', textWrap: 'pretty' }}>
          We gave the model three short clips to transcribe. Could it also describe each voice and explain what makes a joke sound deadpan or a coffee ad sound inviting?
        </p>
      </section>

      {/* Listening deck */}
      <section id="ab-deck" aria-labelledby="ab-title">
        <audio
          ref={audio}
          src={`/audio-bench/${tracks[0].file}`}
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => { setPlaying(false); paint() }}
          onEnded={() => { pause(); audio.current.currentTime = 0 }}
          onLoadedMetadata={paint}
          onSeeked={paint}
          onTimeUpdate={() => { if (audio.current.currentTime >= stopAt.current) pause() }}
        />
        <div className="player">
          <div id="ab-art" aria-hidden="true">{covers[index]}</div>
          <div className="now min-w-0">
            <div id="ab-kicker" className="mono uppercase">0{index + 1} / {track.kind}</div>
            <h3 id="ab-title" aria-live="polite">{track.title}</h3>
          </div>
          <div className="switch flex" role="group" aria-label="Audio visualization">
            {[['wave', 'Waveform', AudioLines], ['pitch', 'Pitch', PitchIcon]].map(([id, label, Icon]) => (
              <button key={id} onClick={() => setMode(id)} aria-pressed={mode === id} className="flex items-center justify-center gap-1.5" title={label} aria-label={label}>
                <Icon className="icon" /><span>{label}</span>
              </button>
            ))}
          </div>
          <div className="timeline relative">
            <canvas ref={canvas} aria-hidden="true" />
            <div ref={cursor} className="cursor" aria-hidden="true" />
            <input
              ref={seek} id="ab-seek" type="range" defaultValue="0" min="0" max={track.duration} step="0.01"
              aria-label="Playback position in seconds"
              onInput={e => seekTo(Number(e.currentTarget.value))}
              onPointerMove={showTip}
              onPointerLeave={() => setTip(null)}
              onKeyDown={e => {
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                  e.preventDefault()
                  seekTo(audio.current.currentTime + (e.key === 'ArrowLeft' ? -.1 : .1))
                }
                if (e.key === ' ') { e.preventDefault(); togglePlayback() }
              }}
            />
            {tip && <output id="ab-tip" htmlFor="ab-seek" style={{ left: tip.left }}>{tip.text}</output>}
          </div>
          <div className="transport flex items-center justify-between">
            <div className="flex items-center">
              <button onClick={() => selectTrack(index - 1, !audio.current.paused)} title="Previous recording" aria-label="Previous recording"><SkipBack className="icon" /></button>
              <button id="ab-play" onClick={togglePlayback} title={playing ? 'Pause' : 'Play'} aria-label={playing ? 'Pause' : 'Play'}>
                {playing ? <Pause className="icon filled" /> : <Play className="icon filled" />}
              </button>
              <button onClick={() => selectTrack(index + 1, !audio.current.paused)} title="Next recording" aria-label="Next recording"><SkipForward className="icon" /></button>
              <div className="clock mono">
                <span ref={position} id="ab-position">0:00.00</span> <span className="slash">/</span> <span id="ab-duration">{clock(track.duration)}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <label className="speed relative" title="Playback speed">
                <span>{rate}×</span><ChevronDown className="icon" />
                <select
                  value={rate} aria-label="Playback speed"
                  onChange={e => {
                    const next = Number(e.target.value)
                    audio.current.defaultPlaybackRate = audio.current.playbackRate = next
                    setRate(next)
                  }}
                >
                  {[.5, .75, 1, 1.25, 1.5].map(r => <option key={r} value={r}>{r}×</option>)}
                </select>
              </label>
              <button
                id="ab-loop" title="Repeat recording" aria-label="Repeat recording" aria-pressed={loop}
                onClick={() => { audio.current.loop = !loop && excerpt < 0; setLoop(!loop) }}
              >
                <Repeat className="icon" />
              </button>
            </div>
          </div>
        </div>
        <div id="ab-queue" className="grid grid-cols-3" role="group" aria-label="Choose a recording">
          {tracks.map((t, i) => (
            <button
              key={t.file} className="track" style={{ '--color': t.ink }} aria-pressed={i === index} aria-label={`${t.file} · ${t.title}`}
              onClick={() => i === index ? togglePlayback() : selectTrack(i, !audio.current.paused)}
            >
              <span className="name"><span className="thumbnail">{covers[i]}</span>{t.file}</span>
              <span className="playing"><AudioLines className="icon" /></span>
              <span className="len mono">{clock(t.duration)}</span>
            </button>
          ))}
        </div>
        {failed && <p id="ab-error" role="alert">Playback couldn’t start. Please check your connection and try again.</p>}
      </section>

      {/* Listening notes and measurements */}
      <div className="details grid items-start">
        <div className="min-w-0">
          <section aria-labelledby="ab-transcript-title">
            <div className="heading flex items-center justify-between">
              <h3 id="ab-transcript-title">Transcript</h3>
              <button id="ab-copy" onClick={copyTranscript} className="flex items-center gap-1.5" title="Copy transcript">
                <Copy className="icon" /><span aria-live="polite">{copied}</span>
              </button>
            </div>
            <div ref={words} id="ab-words" key={track.file} className={textOf(track).length > 135 ? 'long' : ''} aria-label="Select a phrase to play from there">
              {track.transcript.map(([start, end, text, times], i) => (
                <span key={start}>
                  {i > 0 && (index === 0 ? <br /> : ' ')}
                  <span
                    className="phrase" role="button" tabIndex={0} title={`Play from ${clock(start)}`} aria-label={`${text} · Play from ${clock(start)}`}
                    onClick={() => startAt(start)}
                    onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startAt(start) } }}
                  >
                    {text.split(' ').map((word, j) => (
                      <span key={j} className="contents">{j > 0 && ' '}<span data-start={times[j]} data-end={times[j + 1] || end}>{word}</span></span>
                    ))}
                  </span>
                </span>
              ))}
            </div>
          </section>
          <section id="ab-moments" aria-labelledby="ab-notes-title">
            <h3 id="ab-notes-title" className="heading">Listening notes</h3>
            <ol id="ab-notes">
              {track.notes.map(([start, end, heading, note], i) => {
                const active = playing && i === excerpt
                return (
                  <li key={start}>
                    <button
                      className={active ? 'note active' : 'note'}
                      aria-label={`Play ${heading} from ${clock(start)} to ${clock(end)}. ${note}`}
                      onClick={() => active ? pause() : startAt(start, i)}
                    >
                      <span className="stamp mono">
                        {active ? <Pause className="icon filled" /> : <Play className="icon filled" />}{clock(start)}
                      </span>
                      <span><strong>{heading}</strong><span className="text">{note}</span></span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </section>
        </div>
        <aside aria-labelledby="ab-profile-title">
          <h3 id="ab-profile-title" className="heading flex items-center justify-between">Voice profile<AudioLines className="icon" /></h3>
          <dl id="ab-profile">
            <div><dt>Voice</dt><dd>{track.voice}</dd></div>
            <div><dt>Accent</dt><dd>{track.accent}</dd></div>
            <div><dt>Tone</dt><dd>{track.tone}</dd></div>
          </dl>
          <p id="ab-reading">{track.reading}</p>
          <dl id="ab-metrics" className="grid grid-cols-3">
            <div><dt>Median pitch</dt><dd>{track.stats[1]} <span>Hz</span></dd></div>
            <div><dt>Pace</dt><dd>{Math.round(wordCount * 60 / track.duration)} <span>wpm</span></dd></div>
            <div><dt>Words</dt><dd>{wordCount}</dd></div>
          </dl>
          <details open>
            <summary className="flex items-center justify-between">Sound &amp; setting<ChevronDown className="icon" /></summary>
            <p id="ab-quality">{track.quality} {track.scene}</p>
          </details>
        </aside>
      </div>
      <footer className="flex items-start justify-between gap-6">
        <p>Voice and tone describe how the recordings sound. They can’t establish a speaker’s identity or feelings.</p>
        <span className="mono hidden whitespace-nowrap sm:inline">3 MP3s · {totalLength} s</span>
      </footer>

      {/* How to read the results */}
      <dialog ref={guide} onClick={closeOnBackdrop} aria-labelledby="ab-about">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold" id="ab-about">Analysis method</h2>
          <form method="dialog"><button className="flex items-center justify-center" aria-label="Close"><X className="icon" /></button></form>
        </div>
        <h3>Direct listening</h3>
        <p>I transcribed the three MP3s by ear and replayed short sections to check words, emphasis and breaths. No external transcription service was used. Punctuation is editorial. “Aroma Brew” is a phonetic spelling.</p>
        <h3>What the voice suggests</h3>
        <p>Voice, accent and emotional tone are listening impressions. They don’t establish sex, gender, origin, actual feelings or whether the voice was synthesized. The square covers are illustrations.</p>
        <h3>Waveform and pitch</h3>
        <p>Bars show peak amplitude on a compressed scale, normalized within each clip. I estimated pitch every 10 ms with Praat autocorrelation (70–430 Hz). The medians use voiced frames. To limit tracking errors, the plot omits runs shorter than 60 ms. Gaps can also indicate a breath, an unvoiced sound or silence.</p>
        <h3>Timing and pace</h3>
        <p>Word highlighting is approximate. The rate uses the entire decoded clip, including pauses. Words are counted by spaces. The two quoted gaps use a −45 dBFS silence threshold. Estimates over a few seconds describe only that take.</p>
        <p className="mono" id="ab-source">{track.file} · 44.1 kHz · mono · {track.duration.toFixed(2)} s</p>
      </dialog>
    </div>
  )
}

export default function AudioBench() {
  return (
    <BenchLayout>
      <main className="ab antialiased">
        <div className="page pt-24">
          <Link to="/benchmarks" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted hover:text-dark-text">
            <span aria-hidden="true">←</span> Back to Benchmarks
          </Link>
          <ResolutionNotice />

          {/* Vivek's write-up, condensed from his Medium article */}
          <header>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">AudioBench</h1>
              <span className="session">Session 01</span>
            </div>
            <div className="mt-4 max-w-[72ch] space-y-3 text-[17px] leading-[1.7] text-pretty">
              <p>
                I think of “audio understanding” in terms of how I process audio: I listen to acoustic input, process it and take a subsequent action. When OpenAI announced that GPT Astra 6.3 has “audio understanding”, I wanted to test if my “mental model” made sense. So I came up with an experiment called “AudioBench”, which analyzes audio clips beyond just transcribing them.
              </p>
              <p>
                I expected GPT Astra 6.3 to go beyond text transcription and identify what a human instinctively would, like the narrator’s accent, gender and tone. I was also curious if it could report features that a human could have guessed easily if they were paying attention. Finally, I wanted to know if it could go beyond what a human would do even if they were paying full attention. Astra 6.3 did not disappoint…
              </p>
              <p className="text-sm">
                <a href={article} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
                  Read the full article on Medium <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
          </header>

          <Player />
        </div>
      </main>
    </BenchLayout>
  )
}
