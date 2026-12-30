import { Link } from 'react-router-dom'
import { Play } from 'lucide-react'
import { simDemos, demoUrl } from '../data/simDemos'

const SITE_LOOK = 'inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold text-accent bg-accent/10 border border-accent/30 hover:bg-accent/20 transition-colors'

// Leads to the demo video of a simulation. Shows nothing until that video is on YouTube.
export default function DemoVideoButton({ simId, className = SITE_LOOK, style }) {
  if (!simDemos[simId]?.youtubeId) return null
  return (
    <Link to={demoUrl(simId)} className={className} style={style}>
      <Play size={14} fill="currentColor" aria-hidden="true" />
      Demo Video
    </Link>
  )
}
