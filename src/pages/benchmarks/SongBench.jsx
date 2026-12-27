import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import BenchLayout from '../../components/BenchLayout'
import songs from '../../data/songBench.json'
import './song-bench.css'

// Native port of the SongBench website (github.com/VivekKarmarkar/song-bench, index.html).
// Its text, song data and drawing code are carried over; the recordings are its eleven cue clips.

const article = 'https://medium.com/@vivek-karmarkar/gpt-astra-6-3-audio-understanding-e35c515be8f6'

// Every song is drawn on the same four-second scale.
const span = 4000
const clamp = (x, lo, hi) => Math.max(lo, Math.min(x, hi))
const seconds = ms => (ms / 1000).toFixed(3)
const clock = ms => `${Math.floor(ms / 60000)}:${seconds(ms % 60000).padStart(6, '0')}`

// The bars are drawn once per size, unlit and lit. Playback only moves the edge between the two.
function waveform(canvas, wave) {
  const data = Uint8Array.from(atob(wave), s => s.charCodeAt(0)).subarray(0, span / 5)
  const ctx = canvas.getContext('2d')
  const width = canvas.clientWidth, height = canvas.clientHeight
  const dpi = Math.max(1, window.devicePixelRatio || 1)
  canvas.width = Math.round(width * dpi)
  canvas.height = Math.round(height * dpi)
  const count = Math.max(1, Math.floor(width / (width < 440 ? 3.35 : 4.1)))
  const bars = new Float32Array(count)
  let tallest = 1
  for (let i = 0; i < count; i++) {
    const a = Math.floor(data.length * i / count), b = Math.ceil(data.length * (i + 1) / count)
    let peak = 0, total = 0
    for (let j = a; j < b; j++) {
      peak = Math.max(data[j], peak)
      total += data[j]
    }
    bars[i] = .62 * peak + .38 * total / (b - a)
    tallest = Math.max(tallest, bars[i])
  }
  const layer = color => {
    const sheet = document.createElement('canvas')
    sheet.width = canvas.width
    sheet.height = canvas.height
    const brush = sheet.getContext('2d')
    const step = width / count
    brush.scale(dpi, dpi)
    brush.strokeStyle = color
    brush.lineCap = 'round'
    brush.lineWidth = step * .67
    brush.beginPath()
    for (let i = 0; i < count; i++) {
      const x = (i + .5) * step
      const y = Math.max(.12, (height / 2 - 6) * bars[i] / tallest)
      brush.moveTo(x, height / 2 - y)
      brush.lineTo(x, height / 2 + y)
    }
    brush.stroke()
    return sheet
  }
  const off = layer('#74839e'), on = layer('#66f3d0')
  let edge = -1

  return function light(ratio) {
    const w = canvas.width, h = canvas.height
    const x = Math.round(clamp(ratio, 0, 1) * w)
    if (!w || !h || edge === x) return
    edge = x
    ctx.clearRect(0, 0, w, h)
    if (x < w) ctx.drawImage(off, x, 0, w - x, h, x, 0, w - x, h)
    if (x > 0) ctx.drawImage(on, 0, 0, x, h, 0, 0, x, h)
    if (x > 0 && x < w) {
      const from = Math.max(0, x - 34)
      const glow = ctx.createLinearGradient(from, 0, x, 0)
      glow.addColorStop(0, '#ffffff00')
      glow.addColorStop(1, '#ffffffce')
      ctx.globalCompositeOperation = 'source-atop'
      ctx.fillStyle = glow
      ctx.fillRect(from, 0, Math.min(34, x), h)
      ctx.globalCompositeOperation = 'source-over'
    }
  }
}

function StartIcon(props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><path fill="currentColor" d="M6.4 4.8c0-1.36 1.37-2.05 2.51-1.37l12.02 7.22a1.57 1.57 0 0 1 0 2.7L8.91 20.57c-1.14.68-2.51 0-2.51-1.37Z" /></svg>
}

function PauseIcon(props) {
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...props}><rect fill="currentColor" x="5" y="4" width="5" height="16" rx="1.3" /><rect fill="currentColor" x="14" y="4" width="5" height="16" rx="1.3" /></svg>
}

const messages = { ready: 'Stops at cue', playing: 'Playing to cue', paused: 'Paused', ended: 'Stopped at cue' }
const verbs = { ready: 'Play', playing: 'Pause', paused: 'Resume', ended: 'Replay' }

function Player() {
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('ready')
  const [failed, setFailed] = useState(false)

  const song = songs[index]
  const playing = phase === 'playing'
  const verb = verbs[phase]
  const cut = 100 * song.native / span + '%'

  const audio = useRef(null)
  const deck = useRef(null)
  const detail = useRef(null)
  const canvas = useRef(null)
  const flag = useRef(null)
  const passed = useRef(null)
  const light = useRef(null)

  // Runs every frame during playback, so it writes to the DOM directly.
  const paint = useCallback(() => {
    const player = audio.current
    if (!player || !light.current) return
    const t = player.ended ? song.native : clamp(Math.round(player.currentTime * 1000), 0, song.native)
    light.current(t / span)
    flag.current.classList.toggle('lit', t >= song.native)
    passed.current.textContent = clock(t)
  }, [song])

  useLayoutEffect(() => {
    const draw = () => {
      light.current = waveform(canvas.current, song.wave)
      const room = detail.current.clientWidth, width = flag.current.offsetWidth
      flag.current.style.left = clamp(room * song.native / span - width / 2, 0, room - width) + 'px'
      paint()
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(detail.current)
    return () => observer.disconnect()
  }, [song, paint])

  useEffect(() => {
    if (!playing) return
    let frame
    const tick = () => {
      paint()
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [playing, paint])

  const reflect = () => {
    const player = audio.current
    if (!player) return
    setPhase(player.ended ? 'ended' : !player.paused ? 'playing' : player.currentTime ? 'paused' : 'ready')
    paint()
  }

  const play = () => {
    const player = audio.current
    setFailed(false)
    if (player.error) player.load()
    if (player.ended) player.currentTime = 0
    player.play().catch(err => { if (err.name !== 'AbortError') setFailed(true) })
    reflect()
  }

  const toggle = () => {
    if (playing) audio.current.pause()
    else play()
  }

  const fromStart = () => {
    audio.current.currentTime = 0
    play()
  }

  const choose = next => {
    if (next === index) toggle()
    else {
      // Set here, inside the tap, because phones only allow playback that starts from one.
      audio.current.src = `/song-bench/${songs[next].opening}`
      setIndex(next)
      play()
    }
    if (deck.current.getBoundingClientRect().top < 0) deck.current.scrollIntoView({ block: 'start' })
  }

  // Space plays and pauses unless a control has the focus.
  const toggleRef = useRef(toggle)
  useEffect(() => { toggleRef.current = toggle })
  useEffect(() => {
    const onKey = e => {
      if (e.code === 'Space' && e.target === document.body && !e.repeat) {
        e.preventDefault()
        toggleRef.current()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <section ref={deck} className="deck" aria-label="Song player">
        <div className="flex items-center gap-3 sm:gap-4">
          <button id="sb-play" type="button" onClick={toggle} className="grid shrink-0 place-items-center rounded-full" title={verb} aria-label={`${verb} ${song.title} · Native cue`}>
            {playing ? <PauseIcon width="28" height="28" /> : <StartIcon width="28" height="28" />}
          </button>
          <div className="min-w-0 flex-1" aria-live="polite" aria-atomic="true">
            <h3 id="sb-title" className="text-lg font-bold leading-tight tracking-tight sm:text-2xl">{song.title}</h3>
            <div id="sb-artist" className="mt-0.5 text-sm sm:text-[15px]">{song.artist}</div>
          </div>
          <button id="sb-restart" type="button" onClick={fromStart} className="grid shrink-0 place-items-center rounded-full" title="Play from the beginning" aria-label="Play from the beginning">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1.2 6.8M4 4v6h6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        {/* The moving edge and the one fixed cue share a scale. */}
        <div ref={detail} className="detail relative" style={{ '--cut': cut }}>
          <div className="plot">
            <div className="lines" aria-hidden="true" />
            <canvas ref={canvas} aria-hidden="true" />
            <div className="stem" style={{ left: cut }} aria-hidden="true" />
          </div>
          <button
            ref={flag} type="button" className="flag" onClick={fromStart}
            title={`Play the first ${seconds(song.native)} seconds of ${song.title}`} aria-label={`Play the first ${seconds(song.native)} seconds of ${song.title}`}
          >
            <StartIcon width="13" height="13" /><span>Native cue</span><b>{seconds(song.native)} s</b>
          </button>
          <div className="scale flex justify-between" aria-hidden="true">
            {[0, 1, 2, 3, 4].map(s => <span key={s}>{s} s</span>)}
          </div>
        </div>
        <div className="transport flex items-center gap-3 sm:gap-4">
          <span ref={passed} id="sb-passed">0:00.000</span>
          <span id="sb-status" role="status">{messages[phase]}</span>
          <span>{clock(song.native)}</span>
        </div>
        {failed && <p id="sb-error" role="alert">Could not play this track. Please check your connection and try again.</p>}
        <audio
          ref={audio} src={`/song-bench/${songs[0].opening}`} preload="auto"
          onPlaying={reflect} onPause={reflect} onLoadedMetadata={reflect} onSeeked={reflect} onEnded={reflect} onTimeUpdate={paint}
        />
      </section>

      {/* The entries are ordered by cue length. */}
      <table className="playlist w-full text-left">
        <caption className="sr-only">First-try identifications, ordered by the length of the opening. The native cue is the end of the first correctly identified clip.</caption>
        <thead>
          <tr><th scope="col">Song</th><th scope="col" className="whitespace-nowrap text-right">Native cue</th></tr>
        </thead>
        <tbody>
          {songs.map((item, i) => {
            const active = i === index
            return (
              <tr key={item.id} className={active ? 'active' : ''} onClick={() => choose(i)}>
                <td>
                  <button type="button" aria-current={active || undefined} aria-label={`${active ? verb : 'Play'} ${item.title} by ${item.artist}`}>
                    {active && playing ? <PauseIcon /> : <StartIcon />}
                    <span><strong>{item.title}</strong><small>{item.artist}</small></span>
                  </button>
                </td>
                <td><time dateTime={`PT${seconds(item.native)}S`}>{seconds(item.native)} s</time></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </>
  )
}

export default function SongBench() {
  return (
    <BenchLayout>
      <main className="sb antialiased">
        <div className="mx-auto max-w-[900px] px-4 pb-16 pt-24 sm:px-7 md:px-10">
          <Link to="/benchmarks" className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted hover:text-dark-text">
            <span aria-hidden="true">←</span> Back to Benchmarks
          </Link>

          <header>
            <div className="flex items-center gap-2">
              <h1 className="text-3xl font-bold tracking-tight">SongBench</h1>
              <div className="summary"><span>{songs.length} songs</span><i aria-hidden="true" />Under 4 s</div>
            </div>

            <div className="video">
              <iframe
                src="https://www.youtube.com/embed/R0NVMMy3nzA"
                title="SongBench Demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            {/* Vivek's write-up, condensed from his Medium article */}
            <div className="mt-6 max-w-[72ch] space-y-3 text-[17px] leading-[1.7] text-pretty">
              <p>
                I think of “audio understanding” in terms of how I process audio: I listen to acoustic input, process it and take a subsequent action. When OpenAI announced that GPT Astra 6.3 has “audio understanding”, I wanted to test if my “mental model” made sense. So I came up with an experiment called “SongBench”, which is about guessing a song just by hearing the initial bit of the song.
              </p>
              <p>
                This is primarily a case of an acoustic input to my brain, my brain processing it and checking its knowledge base, and producing an action signaling song recognition. I thought that if GPT Astra 6.3 has “audio understanding”, it too should be able to guess famous songs from their initial bits, and indeed it was able to do so…
              </p>
              <p className="text-sm">
                <a href={article} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium text-accent hover:underline underline-offset-4">
                  Read the full article on Medium <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </p>
            </div>
          </header>

          {/* The text around the player comes from the SongBench README */}
          <section aria-labelledby="sb-challenge" className="mt-8">
            <h2 id="sb-challenge">Can you name a song from the same few seconds GPT Astra 6.3 heard?</h2>
            <p className="note mt-2">
              Pick a song. The waveform lights up until it reaches the green <strong>Native cue</strong> marker, then the audio stops. Tap the marker to hear that same opening again.
            </p>
            <Player />
          </section>

          <footer className="note mt-8 space-y-3">
            <p>To test native audio understanding, we gave GPT Astra 6.3 shuffled, unlabeled openings. If it held off on a guess, it heard a longer clip starting at the same point. We recorded its first title before checking the answer. Some songs had come up earlier in the project, so the model still had that context.</p>
            <p>The marker shows <strong>how much audio the model heard</strong> when it first named the song correctly. A shorter clip might also have worked. The experiment didn't time how long the model took to respond.</p>
            <p>We picked 11 songs the model got right on its first guess with less than four seconds of audio. That selection can't tell you its overall accuracy. The player replays the clips and shows the recorded results without calling a model.</p>
          </footer>
        </div>
      </main>
    </BenchLayout>
  )
}
