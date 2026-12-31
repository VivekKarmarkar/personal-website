import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CVNNs from './pages/CVNNs'
import QuatPINNs from './pages/QuatPINNs'
import TeachingPINNs from './pages/TeachingPINNs'
import Lectures from './pages/teaching-pinns/Lectures'
import LecturePage from './pages/teaching-pinns/LecturePage'
import Tutorials from './pages/teaching-pinns/Tutorials'
import TutorialPage from './pages/teaching-pinns/TutorialPage'
import Perspectives from './pages/teaching-pinns/Perspectives'
import PerspectivePage from './pages/teaching-pinns/PerspectivePage'
import InteractiveSims from './pages/InteractiveSims'
import EarnshawTheorem from './pages/sims/EarnshawTheorem'
import ProjectileMotion from './pages/sims/ProjectileMotion'
import MatrixTransforms from './pages/sims/MatrixTransforms'
import NeuralNetLego from './pages/sims/NeuralNetLego'
import ElectromagneticGenerator from './pages/sims/ElectromagneticGenerator'
import SequenceConvergence from './pages/sims/SequenceConvergence'
import FeynmanConservation from './pages/sims/FeynmanConservation'
import SimDemo from './pages/sims/SimDemo'
import Wonyp from './pages/Wonyp'
import DancerClaude from './pages/DancerClaude'
import ProfessorClaude from './pages/ProfessorClaude'
import SunoSongs from './pages/SunoSongs'
import VeritasBluePi from './pages/VeritasBluePi'
import ImuLe from './pages/ImuLe'
import GolfModeling from './pages/GolfModeling'
import PctPt from './pages/PctPt'
import TrackMan from './pages/TrackMan'
import VisualizationTools from './pages/VisualizationTools'
import PatScan from './pages/PatScan'
import ClaudeCodeOS from './pages/ClaudeCodeOS'
import ClaudeCodeOSMain from './pages/ClaudeCodeOSMain'
import ClaudeCodeOSFlight from './pages/ClaudeCodeOSFlight'
import ClaudeCodeOSPhoneCall from './pages/ClaudeCodeOSPhoneCall'
import ClaudeCodeOSNews from './pages/ClaudeCodeOSNews'
import VmClaude from './pages/VmClaude'
import Rcp from './pages/Rcp'
import ClaudeCaudio from './pages/ClaudeCaudio'
import ClaudeCodeLM from './pages/ClaudeCodeLM'
import ClaudeSense from './pages/ClaudeSense'
import AgenticAlgorithmDiscovery from './pages/AgenticAlgorithmDiscovery'
import AgenticResearchVsProduct from './pages/AgenticResearchVsProduct'
import AstraBenchmarking from './pages/AstraBenchmarking'
import Writing from './pages/Writing'
import Benchmarks from './pages/Benchmarks'
import AudioBench from './pages/benchmarks/AudioBench'
import SongBench from './pages/benchmarks/SongBench'
import SoundBench from './pages/benchmarks/SoundBench'
import PhysGameBench from './pages/benchmarks/PhysGameBench'
import NetflixBench from './pages/benchmarks/NetflixBench'
import ClaudeCodeProjects from './pages/writing/ClaudeCodeProjects'
import DreamArchitecture from './pages/writing/DreamArchitecture'
import WillItBecomeObsolete from './pages/writing/WillItBecomeObsolete'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cvnns" element={<CVNNs />} />
        <Route path="/quat-pinns" element={<QuatPINNs />} />
        <Route path="/teaching-pinns" element={<TeachingPINNs />} />
        <Route path="/teaching-pinns/lectures" element={<Lectures />} />
        <Route path="/teaching-pinns/lectures/:lectureId" element={<LecturePage />} />
        <Route path="/teaching-pinns/tutorials" element={<Tutorials />} />
        <Route path="/teaching-pinns/tutorials/:tutorialId" element={<TutorialPage />} />
        <Route path="/teaching-pinns/perspectives" element={<Perspectives />} />
        <Route path="/teaching-pinns/perspectives/:perspectiveId" element={<PerspectivePage />} />
        <Route path="/interactive-sims" element={<InteractiveSims />} />
        <Route path="/sims/earnshaw-theorem" element={<EarnshawTheorem />} />
        <Route path="/sims/projectile-motion" element={<ProjectileMotion />} />
        <Route path="/sims/matrix-transforms" element={<MatrixTransforms />} />
        <Route path="/sims/neural-net-lego" element={<NeuralNetLego />} />
        <Route path="/sims/electromagnetic-generator" element={<ElectromagneticGenerator />} />
        <Route path="/sims/sequence-convergence" element={<SequenceConvergence />} />
        <Route path="/sims/feynman-conservation" element={<FeynmanConservation />} />
        <Route path="/sims/:simId/demo" element={<SimDemo />} />
        <Route path="/wonyp" element={<Wonyp />} />
        <Route path="/dancer-claude" element={<DancerClaude />} />
        <Route path="/professor-claude" element={<ProfessorClaude />} />
        <Route path="/suno-songs" element={<SunoSongs />} />
        <Route path="/veritas-blue-pi" element={<VeritasBluePi />} />
        <Route path="/imu-le" element={<ImuLe />} />
        <Route path="/golf-modeling" element={<GolfModeling />} />
        <Route path="/pct-pt" element={<PctPt />} />
        <Route path="/trackman" element={<TrackMan />} />
        <Route path="/visualization-tools" element={<VisualizationTools />} />
        <Route path="/pat-scan" element={<PatScan />} />
        <Route path="/claude-code-os" element={<ClaudeCodeOS />} />
        <Route path="/claude-code-os/main" element={<ClaudeCodeOSMain />} />
        <Route path="/claude-code-os/flight" element={<ClaudeCodeOSFlight />} />
        <Route path="/claude-code-os/phone-call" element={<ClaudeCodeOSPhoneCall />} />
        <Route path="/claude-code-os/news" element={<ClaudeCodeOSNews />} />
        <Route path="/vm-claude" element={<VmClaude />} />
        <Route path="/rcp" element={<Rcp />} />
        <Route path="/claude-caudio" element={<ClaudeCaudio />} />
        <Route path="/claude-code-lm" element={<ClaudeCodeLM />} />
        <Route path="/claudesense" element={<ClaudeSense />} />
        <Route path="/agentic-algorithm-discovery" element={<AgenticAlgorithmDiscovery />} />
        <Route path="/agentic-research-vs-product" element={<AgenticResearchVsProduct />} />
        <Route path="/gpt-6-3-astra-external-benchmarking" element={<AstraBenchmarking />} />
        <Route path="/writing" element={<Writing />} />
        <Route path="/benchmarks" element={<Benchmarks />} />
        <Route path="/benchmarks/audio-bench" element={<AudioBench />} />
        <Route path="/benchmarks/song-bench" element={<SongBench />} />
        <Route path="/benchmarks/sound-bench" element={<SoundBench />} />
        <Route path="/benchmarks/phys-game-bench" element={<PhysGameBench />} />
        <Route path="/benchmarks/netflix-bench" element={<NetflixBench />} />
        <Route path="/writing/claude-code-projects-getting-started" element={<ClaudeCodeProjects />} />
        <Route path="/writing/the-dream-architecture" element={<DreamArchitecture />} />
        <Route path="/writing/will-it-become-obsolete" element={<WillItBecomeObsolete />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
