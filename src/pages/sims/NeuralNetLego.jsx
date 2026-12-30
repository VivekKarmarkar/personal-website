import { Link } from 'react-router-dom'
import Layout from '../../components/Layout'
import DemoVideoButton from '../../components/DemoVideoButton'
import PhoneSim, { LandscapeNotice } from '../../components/PhoneSim'
import NeuralNetLegoSim from '../../sims/ml/NeuralNetLegoSim'

export default function NeuralNetLego() {
  return (
    <Layout className="sim-layout">
      <div className="min-h-screen bg-dark-bg py-8 px-4">
        <div className="sim-flow max-w-7xl mx-auto">
          {/* Back link */}
          <div className="sim-back flex flex-wrap items-center gap-x-6 gap-y-3 mb-6">
            <Link
              to="/interactive-sims"
              className="inline-flex items-center gap-2 text-dark-muted hover:text-white text-sm transition-colors"
            >
              <span>←</span>
              Back to Simulations
            </Link>
            <DemoVideoButton simId="neural-net-lego" />
          </div>

          {/* Header */}
          <div className="sim-about mb-6">
            <h1 className="text-3xl font-bold text-white mb-2">Neural Net Lego</h1>
            <p className="text-dark-muted text-lg">
              Build neural network architectures visually and watch the code auto-generate
            </p>
          </div>

          {/* Philosophy note */}
          <div className="sim-about bg-accent/10 border border-accent/30 rounded-xl p-4 mb-6">
            <p className="text-accent text-sm">
              <strong>Philosophy:</strong> AI models are getting better at writing code — the valuable skill is now
              <em> understanding</em> the architecture-to-code mapping. Build your network like Lego blocks and
              see how it translates to code across different frameworks.
            </p>
          </div>

          <LandscapeNotice />

          {/* Simulation - breaks out of container for full width */}
          <div className="w-[calc(100vw-2rem)] ml-[calc(-50vw+50%+1rem)]">
            <PhoneSim name="lego">
              <NeuralNetLegoSim
                showFrameworkDropdown={true}
                height="800px"
              />
            </PhoneSim>
          </div>

          {/* Instructions */}
          <div className="sim-about sim-dark mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-neutral-900 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 text-sm">Adding Layers</h3>
              <p className="text-dark-muted text-xs">
                Drag the "Layer" block from the toolbox into the building area, or click the + button after existing layers.
              </p>
            </div>
            <div className="bg-neutral-900 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 text-sm">Adding Neurons</h3>
              <p className="text-dark-muted text-xs">
                Drag neurons with different activation functions into layers, or click the + inside a layer. Click a neuron to cycle its activation.
              </p>
            </div>
            <div className="bg-neutral-900 rounded-xl p-4">
              <h3 className="text-white font-semibold mb-2 text-sm">Frameworks</h3>
              <p className="text-dark-muted text-xs">
                Use the dropdown to see how your architecture translates to JAX/Equinox, PyTorch, TensorFlow/Keras, or Julia/Flux.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
