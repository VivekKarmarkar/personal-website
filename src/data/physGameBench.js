import { simulations } from './simulations'
import { simDemos } from './simDemos'

// The games of PhysGameBench, by website, in the order of the page.
// `story` is Vivek's own, condensed from his dictation and his Medium articles; `played` is what Claude did.

// A simulation of this website. Its video comes from simDemos.js, so a youtubeId added there shows up here too.
function ownGame(id, text) {
  const { title, url, thumbnail } = simulations.find(s => s.id === id)
  const { youtubeId, width, height } = simDemos[id]
  return { id, title, url, thumbnail, youtubeId, width, height, ...text }
}

export const gameSites = [
  {
    name: 'My Website',
    games: [
      ownGame('feynman-conservation', {
        story: 'This is an interactive version of the legendary lesson about conservation of energy that Richard Feynman tells as a story in Volume 1 of his Lectures. A child hides 28 indestructible blocks around the house, and you account for all of them by weighing the toy box and measuring the bathwater. I made this game in the early days of AI-assisted coding, and I really had to exercise my understanding of physics to guide the AI that was building it. This was commonly called vibe coding at the time, but in my experience it was an exercise in prompt engineering plus domain expertise. It started in Cove AI, and I ported it to Lovable, then Claude Artifacts, then Claude Code with Opus 4.5, refining it along the way.',
        played: 'won the game.',
      }),
      ownGame('matrix-transforms', {
        story: 'If you’ve experienced the joy of understanding math through visualization, you know that the visualization is usually dynamic and sits inside your head. So the beauty is always in the eye, or rather in the brain, of the beholder. One such experience for me was making slides on the Singular Value Decomposition, popularly known as SVD, where I was trying to capture it geometrically. Slides are static, but in my head the representation was dynamic. I felt it was a great lesson, but it had to be turned into something interactive. So I turned the slides into a game, going from Cove AI to Lovable to Claude Artifacts to Claude Code with Opus 4.5. The essence of the geometric representation is to understand a matrix by how it transforms a unit sphere, colored half red and half blue.',
        played: 'explored it, as there is nothing to win here. It rotated the sphere, made it smaller and larger, and stretched it into an ellipsoid.',
      }),
      ownGame('neural-net-lego', {
        story: 'With neural nets, you usually see the diagram and you see the code, but there is no place where you can play with the diagram and watch the code change in various frameworks. Now, with the rise of coding agents like Claude Code and Codex that typically outperform human coders, people work at a higher level, more with diagrams, flowcharts and architectures. So you want enough of a sense of the code, without having to write it, to understand the layer of abstraction below the one you work at. I built this in Cove AI, then ported it to Lovable and Claude Code with Opus 4.5.',
        played: 'explored it. It built a network with two hidden layers, changed the activation functions, and went through the code in JAX, PyTorch, TensorFlow and Julia.',
      }),
      ownGame('projectile-motion', {
        story: 'Here I took the PhET projectile game and wanted a more advanced version, with more features. It was a test of whether Claude Code could build a game without a vibe-coded prototype to start from. And indeed, Claude Code built it, with Opus 4.5.',
        played: 'didn’t just build it, it also explored it. It launched the ball steeper and faster, added air resistance, and then sent it into a headwind that blew it back past where it started.',
      }),
      ownGame('earnshaw-theorem', {
        story: 'Can fixed charges hold another charge in place? This is another piece of the Feynman Lectures. I wanted to make a Manim explainer from first principles that dove deeper than Feynman did. That was very difficult last year, because it needed an aesthetic appreciation of mathematical ideas, coupled with a deep first-principles understanding of the physics and how it relates to the axiomatic mathematical approach, all coupled with 3Blue1Brown-level exposition skills. So I thought, why not make a game that builds up some of the scaffolding for the video? The video is on pause, but the game shipped, built with Claude Code and Opus 4.5.',
        played: 'tried to hold the charge in place, and it escaped every time. That is the point of the theorem: this game can’t be won.',
      }),
      ownGame('electromagnetic-generator', {
        story: 'Water turns a magnet next to a coil, and the coil lights a bulb. This one is a direct benchmark against PhET: could I code up a simulation like theirs with AI-assisted coding? That was challenging 1.5 years ago. Cove AI struggled and Lovable got it, and from there it went to Claude Artifacts and Claude Code with Opus 4.5.',
        played: 'explored it. It made the magnet stronger, gave the coil more and larger loops, spun the wheel faster, and then shut the water off to show the bulb going dark.',
      }),
      ownGame('sequence-convergence', {
        story: 'A sequence converges when, however small a tolerance you choose, all its terms from some point N onward stay that close to the limit. I got stuck on this definition in my first math course as a freshman. I went home for fall break, and my dad and I sat at the kitchen table and talked about what convergence should mean. Something clicked, and back in my dorm I fired up Python and simulated it. Years later, that code became an app in Cove AI, then a Claude Artifact, and then this game. In Challenge Mode, you get a tolerance and have to find the smallest N that works.',
        played: 'won Challenge Mode. It saw that term 46 was still outside the tolerance, answered N = 47, and that was right.',
      }),
    ],
  },
  {
    name: 'The Universe and More',
    games: [
      {
        id: 'magnetism-mini-golf',
        title: 'Magnetism Mini Golf',
        url: 'https://universeandmore.com/magnetism-mini-golf',
        youtubeId: '9LUSUcBUnvw',
        width: 1526,
        height: 1080,
        story: 'You place magnetic fields that bend the path of a charged ball, so that it lands in the hole. I chose this one because it needs more intelligence than computer use. That makes it a perfect test for a coding agent: computer use is required, but it’s not the bottleneck.',
        played: 'solved all 15 levels, each with a positive and a negative ball. The video replays levels it had already solved.',
      },
      {
        id: 'crack-the-circuit',
        title: 'Crack the Circuit',
        url: 'https://universeandmore.com/crack-the-circuit',
        youtubeId: 'yhSLzJdhHlk',
        width: 1620,
        height: 1080,
        story: 'I gave Claude the autonomy to choose this one. You flip switches and unplug bulbs on a locked box, work out the hidden wiring, and then build the circuit yourself.',
        played: 'picked it because it’s pure reasoning, and solved all 18 levels. The video replays two that it had already solved.',
      },
    ],
  },
  {
    name: 'PhET',
    games: [
      {
        id: 'balancing-act',
        title: 'Balancing Act',
        url: 'https://phet.colorado.edu/en/simulations/balancing-act',
        youtubeId: 'FmrGTOS2aV0',
        width: 1728,
        height: 1080,
        story: 'PhET is usually a playground, without many games. This is one example where PhET actually provides the affordance for a game, rather than just a barebones playground, so I chose it. There is a seesaw with weights on it: you predict which way it will tip, place a weight so that it balances, or find the mass of a mystery object.',
        played: 'played level 4, the hardest, and scored 12 out of 12. Most of the pauses where it was thinking are cut from the video.',
      },
      {
        id: 'buoyancy',
        title: 'Buoyancy',
        url: 'https://phet.colorado.edu/en/simulations/buoyancy',
        youtubeId: 'dvnOi_xBqoM',
        width: 1280,
        height: 828,
        story: 'Why does one block float and another sink? I remembered this one because I was trying to make videos that combine 3Blue1Brown-style Manim with Veritasium-style storytelling, and then make them interactive. I wanted to see if I could scaffold this barebones playground into more of a story with characters.',
        played: 'explored it with one block, changing one thing at a time. The best part is the end: an aluminum block that sinks in water pops up and floats in mercury.',
      },
    ],
  },
]
