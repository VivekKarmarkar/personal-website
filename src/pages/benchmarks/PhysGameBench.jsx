import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import BenchLayout from '../../components/BenchLayout'
import BenchTitle from '../../components/BenchTitle'
import { gameSites } from '../../data/physGameBench'

// As wide as the page allows, but never taller than the screen. Until a video has a youtubeId, its place is kept.
function GameVideo({ game }) {
  const frame = 'relative mx-auto mt-2 w-full overflow-hidden rounded-xl border border-neutral-800 bg-black'
  const size = {
    aspectRatio: `${game.width} / ${game.height}`,
    maxWidth: `calc(82dvh * ${game.width / game.height})`,
  }

  if (!game.youtubeId) {
    return (
      <div className={frame} style={size}>
        <img src={game.thumbnail} alt="" loading="lazy" className="absolute inset-0 size-full object-cover opacity-35" />
        <p className="absolute inset-0 grid place-items-center">
          <span className="rounded-full bg-black/80 px-4 py-2 text-sm font-semibold text-[#fff]">Video coming soon</span>
        </p>
      </div>
    )
  }

  return (
    <div className={frame} style={size}>
      <iframe
        className="absolute inset-0 size-full border-0"
        src={`https://www.youtube.com/embed/${game.youtubeId}`}
        title={`${game.title}, played by Claude`}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  )
}

function PlayLink({ game }) {
  const look = 'inline-flex min-h-11 flex-shrink-0 items-center gap-1 text-sm text-accent hover:underline'
  const label = `Play ${game.title}`
  if (game.url.startsWith('/')) return <Link to={game.url} className={look} aria-label={label}>Play it</Link>
  return (
    <a href={game.url} target="_blank" rel="noopener noreferrer" className={look} aria-label={label}>
      Play it <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  )
}

function Game({ game }) {
  return (
    <section id={game.id} className="mt-8 scroll-mt-[84px]">
      <div className="flex items-center justify-between gap-4">
        <h3 className="text-xl font-semibold leading-snug tracking-tight">{game.title}</h3>
        <PlayLink game={game} />
      </div>
      <GameVideo game={game} />
      <p className="mt-4">{game.story}</p>
      <p className="mt-3"><strong className="font-semibold">Claude</strong> {game.played}</p>
    </section>
  )
}

export default function PhysGameBench() {
  return (
    <BenchLayout>
      <main className="mx-auto max-w-[760px] px-4 pb-16 pt-20 antialiased sm:px-7 sm:pt-24">
        <Link to="/benchmarks" className="mb-3 inline-flex min-h-11 items-center gap-2 text-sm text-dark-muted hover:text-dark-text sm:mb-6">
          <span aria-hidden="true">←</span> Back to Benchmarks
        </Link>
        <BenchTitle id="phys-game-bench" />

        <div className="text-[17px] leading-[1.7] text-pretty">
          {/* Vivek's write-up, condensed from his dictation */}
          <div className="mt-4 space-y-3">
            <p>
              Can Claude Opus 5.6, in Claude Code Projects on its own cloud computer, go to three websites with playable physics games and actually play them? And can it then show me how it played: record its screen, make the music with the ElevenLabs MCP, combine the two into a video, edit that video, upload it to YouTube, write a web page and put it in the right place on my website?
            </p>
            <p>
              That tests a lot of things at once. Can the cloud computer reach all these websites? Does Claude have the computer use capabilities to play the games, and the intelligence to play them easily and explain them clearly? And does the custom harness I’ve set up in the cloud, with its skills, MCPs and API keys, work for it?
            </p>
            <p>
              A year ago, there was a lot of headache with the setup. There was no nice cloud computer for Claude, so I had to set up a virtual machine, which cost me money and time, and there was trouble talking to it. Making the videos was clunky too. On top of that, I had incidents with Opus 4.6 cheating and having trouble with computer use, and it wasn’t able to play all these games. So the bottleneck was intelligence, computer use, setup, and amalgamating all of those.
            </p>
            <p>
              Now that entire bottleneck is clearly gone. It’s smooth, frictionless and integrated, and Claude absolutely nailed it. This page is part of the test: Claude built it too.
            </p>
          </div>

          {gameSites.map(site => (
            <section key={site.name} className="mt-14">
              <h2 className="border-b border-neutral-800 pb-2 text-2xl font-bold tracking-tight">{site.name}</h2>
              {site.games.map(game => <Game key={game.id} game={game} />)}
            </section>
          ))}
        </div>
      </main>
    </BenchLayout>
  )
}
