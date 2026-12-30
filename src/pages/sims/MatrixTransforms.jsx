import { Link } from 'react-router-dom'
import Layout from '../../components/Layout'
import DemoVideoButton from '../../components/DemoVideoButton'
import PhoneSim, { PhoneNotice, SplitNotice } from '../../components/PhoneSim'
import MatrixTransformsSim from '../../sims/maths/MatrixTransformsSim'

// The whole view turns, wherever the finger is
const grabView = (touch) => touch.target.tagName === 'CANVAS' ? { x: touch.clientX, y: touch.clientY } : null

export default function MatrixTransforms() {
  return (
    <Layout className="sim-layout">
      <article className="w-full py-8 px-4">
        <div className="sim-flow max-w-screen-xl mx-auto">

          {/* Back button */}
          <div className="sim-back flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
            <Link
              to="/interactive-sims"
              className="inline-flex items-center gap-2 text-dark-muted hover:text-white transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Simulations
            </Link>
            <DemoVideoButton simId="matrix-transforms" />
            <PhoneNotice />
          </div>

          {/* Simulation */}
          <SplitNotice />
          <PhoneSim name="matrix" grabPoint={grabView}>
            <MatrixTransformsSim />
          </PhoneSim>

        </div>
      </article>
    </Layout>
  )
}
