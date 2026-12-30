import { Link } from 'react-router-dom'
import Layout from '../../components/Layout'
import FeynmanPhone from '../../components/FeynmanPhone'
import { PhoneNotice, SplitNotice } from '../../components/PhoneSim'
import usePhone from '../../hooks/usePhone'
import FeynmanConservationSim from '../../sims/physics/FeynmanConservationSim'

export default function FeynmanConservation() {
  const isPhone = usePhone()

  return (
    <Layout className="sim-layout">
      <div className="min-h-screen bg-dark-bg py-4 px-4">
        {/* Back link */}
        <div className="sim-back">
        <Link
          to="/interactive-sims"
          className="inline-flex items-center gap-2 text-dark-muted hover:text-white text-sm mb-4 transition-colors"
        >
          <span>←</span>
          Back to Simulations
        </Link>
        <PhoneNotice />
        </div>

        <SplitNotice />

        {/* Simulation - full width */}
        <div className="sim-wide w-[calc(100vw-2rem)] ml-[calc(-50vw+50%+1rem)]">
          {isPhone ? <FeynmanPhone /> : <FeynmanConservationSim />}
        </div>
      </div>
    </Layout>
  )
}
