import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import Layout from '../../components/Layout'
import { simulations } from '../../data/simulations'
import '../../styles/phone-sims.css'
import { simDemos } from '../../data/simDemos'

export default function SimDemo() {
  const { simId } = useParams()
  const sim = simulations.find(s => s.id === simId)
  const demo = simDemos[simId]

  // The button can be far down a simulation's page, and the router keeps the scroll position.
  useEffect(() => { window.scrollTo(0, 0) }, [simId])

  if (!sim) return <Navigate to="/interactive-sims" replace />
  if (!demo?.youtubeId) return <Navigate to={sim.url} replace />

  const kind = demo.isGame ? 'game' : 'simulation'
  const verb = demo.isGame ? 'play' : 'use'

  return (
    <Layout>
      <div className="w-full pt-8 px-4">
        <div className="max-w-3xl mx-auto">
          <Link
            to={sim.url}
            className="inline-flex items-center gap-2 text-dark-muted hover:text-white text-sm transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to the {demo.isGame ? 'Game' : 'Simulation'}
          </Link>
        </div>
      </div>

      <article className="w-full py-8 px-4">
        <div className="demo-page max-w-3xl mx-auto prose-medium">
          <section className="mb-8">
            <h1>{sim.title}: Demo Video</h1>
            <p className="text-dark-muted text-lg mt-2">
              Watch the demo video for this {kind} to understand how it’s {demo.isGame ? 'played' : 'used'}.
            </p>
          </section>

          {/* As wide as the page allows, but never taller than the screen */}
          <section className="mb-12">
            <iframe
              className="block w-full mx-auto rounded-lg"
              style={{
                aspectRatio: `${demo.width} / ${demo.height}`,
                maxWidth: `calc(85vh * ${demo.width / demo.height})`,
              }}
              src={`https://www.youtube.com/embed/${demo.youtubeId}`}
              title={`${sim.title}: Demo Video`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </section>

          <section className="mb-16">
            <h2>About the {demo.isGame ? 'Game' : 'Simulation'}</h2>
            <p>{demo.about}</p>

            <h2>What the Video Shows</h2>
            <p>{demo.shows}</p>

            <h2>How It Was Created</h2>
            <p>
              This was a test of Opus 5.6 in Claude Code Projects. Could Claude, on its own cloud computer with all
              domains allowed, use my custom harness and skills to go to my website, {verb} this {kind}, record the
              screen, add music, upload the video to YouTube and create this web page? What you see here is the
              result.{demo.howExtra && ` ${demo.howExtra}`}
            </p>
          </section>
        </div>
      </article>
    </Layout>
  )
}
