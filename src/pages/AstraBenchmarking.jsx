import { useLayoutEffect } from 'react'
import { ArrowUp, ArrowUpRight, Maximize2 } from 'lucide-react'
import Layout from '../components/Layout'
import ResolutionNotice from '../components/ResolutionNotice'

const medium = 'https://medium.com/@vivek-karmarkar/gpt-6-3-astra-external-benchmarking-6cd71ad6648e'
const images = '/images/astra-benchmarking'

function Demo({ image, width, height, alt, href, children }) {
  const src = `${images}/${image}.webp`
  return (
    <figure className="mx-auto mb-8" style={{ maxWidth: width }}>
      <figcaption className="mb-1 flex items-center justify-between gap-2 text-sm">
        <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 font-medium">
          {children} <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`Full size screenshot of ${children}`}
          className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-dark-muted! hover:text-dark-text!">
          <Maximize2 size={14} aria-hidden="true" /> Full size
        </a>
      </figcaption>
      <a href={href} target="_blank" rel="noopener noreferrer" className="block rounded-lg ring-1 ring-neutral-800 hover:ring-accent">
        <img src={src} width={width} height={height} alt={alt} loading="lazy" className="w-full rounded-lg" />
      </a>
    </figure>
  )
}

const sections = [
  {
    id: 'sports-analytics',
    title: 'Sports Analytics',
    body: (
      <>
        <p>OpenAI’s own launch page showcased trajecory reconstruction and subsequent analytics from monocular video. People have then tried analyzing soccer, cricket and gym footage.</p>
        <Demo image="sports" width={865} height={800}
          alt="OpenAI’s tennis rally reconstruction with perspective and overhead views of the ball path and a timeline of sounds."
          href="https://openai.com/index/introducing-gpt-6-3-astra/">
          OpenAI’s launch page
        </Demo>
      </>
    ),
  },
  {
    id: 'world-modeling',
    title: 'World Modeling',
    body: (
      <>
        <p>Many demos on Twitter/X focus on generating playable worlds and people achieve this in a matter of a few prompts. Sometimes music is added to these demos. In many cases, these worlds correspond to recreation of historical places from online data. A nice example is a demo of Times Square reconstructed before the 2000s and a killer example is a reconstruction of Edinburgh</p>
        <Demo image="times-square" width={588} height={599}
          alt="Dark Factor’s reconstruction of Times Square from a 1979 photograph, with yellow cabs and neon signs on 42nd Street."
          href="https://x.com/DarkFactorr/status/2132240901644656864">
          @DarkFactorr on X
        </Demo>
        <p>And here’s the killer example…</p>
        <Demo image="edinburgh" width={587} height={764}
          alt="Evan Brooks shows a bus passing through Edinburgh’s Old Town in a street scene rebuilt in Blender."
          href="https://x.com/w1379_/status/2133134972399784318">
          @w1379_ on X
        </Demo>
      </>
    ),
  },
  {
    id: 'video-generation',
    title: 'Video Generation',
    body: (
      <>
        <p>One step beyond world modeling with added music is synthesizing a coherent video with that world combined with music. There was one demo I saw that was hands-down the best demonstration of this — a “Game of Thrones” Rendition of Hyderabad.</p>
        <Demo image="hyderabad" width={586} height={744}
          alt="Sai Yeniganti’s miniature of the illuminated Charminar in a Hyderabad title sequence."
          href="https://x.com/saiyeniganti/status/2132312326116385243">
          @saiyeniganti on X
        </Demo>
      </>
    ),
  },
  {
    id: 'music-synthesis',
    title: 'Music Synthesis',
    body: (
      <>
        <p>Go one step further from Video Generation that already includes World Modeling with good music and you get a video with a DJ set and smoke show with simulated humans. The highlight was the combination and the limitation was simulated humans. Now, people also shipped just synthesized music with GPT 6.3 Astra by giving them clips of their own music. Now that while not having the video component, tested 6.3’s Audio understanding by having it synthesize new music based off an “understanding” of old tracks…</p>
        <Demo image="music" width={582} height={842}
          alt="Julian Schiavo’s simulated DJ set with an LED cube above a crowd at sunset."
          href="https://x.com/_julianschiavo/status/2132309494210388457">
          @_julianschiavo on X
        </Demo>
      </>
    ),
  },
  {
    id: 'simulating-stochasticity',
    title: 'Simulating Stochasticity',
    body: (
      <>
        <p>There were a few demos where people were trying to predict the trajectory of a rolled dice and they calibrated it with video footage. I thought this was exotic and tested 6.3’s video analysis along with its coding ability. Whether or not it was able to simulate such a complex phenomenon typically modeled with stochastic methods is unknown to me… I think it was an interesting idea to explore and caught my attention…</p>
        <Demo image="dice" width={600} height={530}
          alt="Osgood compares footage of a die rolling in a blue bowl with a 3D simulation and a timing plot."
          href="https://x.com/osgood001/status/2132872642919358789">
          @osgood001 on X
        </Demo>
      </>
    ),
  },
  {
    id: 'human-movement-tracking',
    title: 'Human Movement Tracking',
    body: (
      <>
        <p>There were quite a few demos of people’s eyes being tracked as they were reading books or 6.3 able to guess what someone wrote from their hand movements. Maybe this could lead to a method of helping specially abled people interact with frontier AI or maybe this already exists or maybe someone is building it :)</p>
        <Demo image="tracking" width={577} height={719}
          alt="Srijit Iyer reads a book alongside a plot of his eye movements tracing lines of text."
          href="https://x.com/srijitiyer/status/2133985648436715909">
          @srijitiyer on X
        </Demo>
      </>
    ),
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics',
    body: (
      <>
        <p>I saw someone getting 6.3 to analyze defects in a car simply by listening to the audio and it as far as I remember almost nailed it. I also saw another demo where someone gave it an audio of human sounds associated with a medical condition and 6.3 nailed that too.</p>
        <Demo image="diagnostics" width={562} height={976}
          alt="atareh’s post about identifying a worn outer CV joint from a car recording, with a still of the white car."
          href="https://x.com/atareh/status/2132229301802295714">
          @atareh on X
        </Demo>
      </>
    ),
  },
]

export default function AstraBenchmarking() {
  // A shared fragment can arrive before React has mounted its heading.
  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (sections.some(section => section.id === id)) {
      document.getElementById(id)?.scrollIntoView()
    }
  }, [])

  return (
    <Layout>
      <article className="mx-auto max-w-[704px] px-4 py-10 sm:py-16 prose-medium [&_p]:text-pretty">
        <ResolutionNotice />

        <header className="mb-7">
          <div className="mb-6 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-dark-muted">
              <span className="flex size-10 items-center justify-center rounded-full bg-mta-brown font-bold text-[#fff]">W</span>
              Writing
            </div>
            <a href={medium} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm font-medium">
              Read on Medium <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <h1 className="mb-4! text-[clamp(1.75rem,7.5vw,2.5rem)]! text-balance">
            GPT 6.3 Astra <span className="block">“External Benchmarking”</span>
          </h1>
          <p className="mb-4! text-balance! text-dark-muted! italic leading-relaxed">A Note about ideas people are exploring with GPT 6.3 Astra that I found fascinating</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-dark-muted">
            <span className="font-medium text-dark-text">Vivek Karmarkar</span>
            <span className="flex items-center gap-2">
              <time dateTime="2026-12">December 2026</time>
              <span aria-hidden="true">·</span> 4 min read
            </span>
          </div>
        </header>

        <figure className="mb-9">
          <a href={`${images}/cover.webp`} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
            <img src={`${images}/cover.webp`} width="1400" height="788" className="w-full rounded-lg"
              alt="GPT 6.3 Astra “External Benchmarking” cover with an illustrated comparison chart in violet." />
          </a>
          <figcaption className="mt-2 text-center text-sm text-dark-muted">Image made wirh ChatGPT</figcaption>
        </figure>

        {/* The original list doubles as the table of contents. */}
        <nav aria-label="Article sections">
          <p>People are doing amazing things with GPT 6.3 Astra and I’m seeing the various demos cluster into categories:</p>
          <ol className="grid gap-x-8 text-base sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
            {sections.map(({ id, title }, index) => (
              <li key={id}>
                <a href={`#${id}`} className="group flex items-baseline gap-3 py-2">
                  <span aria-hidden="true" className="font-mono text-sm">0{index + 1}</span>
                  <span className="text-dark-text group-hover:underline underline-offset-4">{title}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map(({ id, title, body }, index) => (
          <section key={id} aria-labelledby={id}>
            <h2 id={id} className="flex scroll-mt-24 sm:scroll-mt-8 items-baseline gap-3 border-b border-neutral-800 pb-3">
              <span aria-hidden="true" className="font-mono text-base text-accent">0{index + 1}</span>
              {title}
            </h2>
            {body}
          </section>
        ))}

        <section>
          <h2>Conclusion</h2>
          <p>This is a rather quick and rushed article from my perspective and it primarily serves as a note to myself about what “other people” (hence the word “external”) are doing with GPT 6.3 Astra and what I found particularly interesting. I am still running my own benchmarks and exploring my curiosity with this model. What I know for sure in terms of limitation is that it struggles with simulating photorealistic humans.</p>
          <p>— Vivek</p>
        </section>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-neutral-800 pt-6 text-sm">
          <ul className="flex flex-wrap gap-2 text-dark-muted" aria-label="Topics">
            {['ChatGPT', 'Gpt 6 3 Astra', 'Benchmarking', 'AI'].map(tag => (
              <li key={tag} className="rounded-full border border-dark-muted/40 px-3 py-1">{tag}</li>
            ))}
          </ul>
          <a href="#" className="inline-flex min-h-11 items-center gap-1">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </footer>
      </article>
    </Layout>
  )
}
