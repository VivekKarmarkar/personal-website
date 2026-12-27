import { FlaskConical, Layers, Waypoints } from 'lucide-react'

// One entry per piece of writing, newest first. Each becomes a card on /writing.
// icon is any lucide-react icon, drawn in near-black on color, so pick a light color.
export const writing = [
  {
    id: 'gpt-6-3-astra-external-benchmarking',
    title: 'GPT 6.3 Astra “External Benchmarking”',
    description: 'Seven kinds of demos that caught my attention',
    date: 'December 2026',
    tags: ['note'],
    url: '/gpt-6-3-astra-external-benchmarking',
    color: '#c4b5fd',
    icon: Layers,
  },
  {
    id: 'agentic-research-vs-product',
    title: 'Agentic Research Beats Agentic Product Development',
    description: 'Why one-shotting works for research and fails for novel products',
    date: '1 September 2026',
    tags: ['essay'],
    url: '/agentic-research-vs-product',
    color: '#a7d89a',
    icon: FlaskConical,
  },
  {
    id: 'agentic-algorithm-discovery',
    title: 'Agentic Algorithm Discovery',
    description: 'The case for letting AI agents discover the algorithms',
    date: '19 May 2026',
    tags: ['paper'],
    url: '/agentic-algorithm-discovery',
    color: '#fdba74',
    icon: Waypoints,
  },
]
