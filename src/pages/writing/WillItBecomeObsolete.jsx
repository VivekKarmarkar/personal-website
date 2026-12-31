import { Link } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import BackToWriting from '../../components/BackToWriting'
import Layout from '../../components/Layout'
import { AxesDiagram, BreakdownDiagram, ProofLoopDiagram } from './ObsoleteDiagrams'

export default function WillItBecomeObsolete() {
  return (
    <Layout>
      <article className="mx-auto max-w-[704px] px-4 py-10 sm:py-16 prose-medium [&_p]:text-pretty">
        <header className="mb-8">
          <div className="mb-6"><BackToWriting /></div>
          <h1 className="mb-4! text-[clamp(1.75rem,7.5vw,2.5rem)]! text-balance">Will It Become Obsolete?</h1>
          <p className="mb-4! text-dark-muted!">I helped GPT 6.3 Astra finish a Netflix-style thriller. What happens to that help when the models get better?</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-dark-muted">
            <span className="font-medium text-dark-text">Vivek Karmarkar</span>
            <time dateTime="2026-12-30">30 December 2026</time>
            <span className="rounded-full border border-dark-muted/40 px-3 py-1">agentic AI</span>
          </div>
        </header>

        <section>
          <p>I gave GPT 6.3 Astra an old Sora clip of mine, under ten seconds of a Hindi thriller, and asked it to make the rest of the episode. That’s <Link to="/benchmarks/netflix-bench">NetflixBench</Link>. This is Take 20:</p>
          <div className="relative mx-auto mb-6 aspect-video w-full max-w-[calc(82dvh*16/9)] overflow-hidden rounded-xl bg-black">
            <iframe
              className="absolute inset-0 size-full border-0"
              src="https://www.youtube.com/embed/YHwL4LN9t-Q"
              title="ANDAR, Take 20"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
          <p>It was pretty hard. The real test was simulating photorealistic humans with code, with minimal use of generative video models, and many demos on Twitter say the same thing: human simulation is difficult. GPT 6.3 Astra did not one-shot it, which meant I had to step in and do some things.</p>
          <p>So here is the important question. As model capability grows, will whatever I did stay relevant for future generations of models, or will it become obsolete? And if it’s likely to become obsolete, is there a way around it?</p>
        </section>

        <section>
          <h2>What I did</h2>
          <p><strong>I broke the problem down.</strong> It could not one-shot it, so I said, let’s take it in pieces. Before you extrapolate the story, do you understand the story? Then can you write the rest of it? Then the audio, and only then the video.</p>
          <BreakdownDiagram />
          <p><strong>I gave it feedback loops.</strong> The text stays fixed, but the audio and the video go around in a loop. The audio shouldn’t impose unrealistic requirements on the video, and the video might have some realistic, physical thing that the audio needs to capture. When he pulls the door open and it swings shut behind him, the creak and the latch have to follow what the door does.</p>
          <p><strong>I used internal benchmarking.</strong> Can we identify something that worked? Then I’d say: yes, that worked, this is what didn’t, now fix the remaining parts based on the good one. Her phone call at the end worked, so it became a reference for the earlier shots of her. It’s some kind of reinforcement learning from human feedback, with good and bad examples. That may be more specific to this problem, or maybe not.</p>
        </section>

        <section>
          <h2>I also pointed in directions</h2>
          <p>Look at the Disney and Pixar research. Have you looked at SINDy, which finds simple equations in motion data, to model this? Have you looked at MuJoCo, a physics simulator, for the biomechanics? When you simulate a human, think about a baseline model with perturbations.</p>
          <p>At first I thought of these as constraints on the solution space, but they aren’t even soft constraints. They’re feasible starting points: go in this direction and see.</p>
          <p>Did they matter? It said it used them, and the project’s notes do trace SINDy and MuJoCo to the shot where he walks out of the door. But that isn’t the same as knowing they mattered. Maybe it would have found them by itself. To know that, you would need some kind of provenance tracking system, and we didn’t have one.</p>
        </section>

        <section>
          <h2>So, does it become obsolete?</h2>
          <p>With models getting better, I think it would. What wouldn’t become obsolete, I think, is packaging these things. Imagine a file called philosophy.md that you hand to the model:</p>
          <details className="ob-file">
            <summary>philosophy.md <ChevronDown size={18} aria-hidden="true" /></summary>
            <div>
              <p><strong>If you get stuck, break the problem down.</strong> Get the smaller pieces to work, then move to the other pieces.</p>
              <p><strong>Use what worked to fix what didn’t.</strong> Sometimes it comes down to how a human perceives it. Then show the human, and use their feedback to alter your strategy.</p>
              <p><strong>If pieces depend on each other, create a feedback loop between them.</strong> If someone can give you an external feedback loop, that’s better.</p>
              <p><strong>Exercise your own discretion and judgment.</strong></p>
            </div>
          </details>
        </section>

        <section>
          <h2>What doesn’t depend on capability</h2>
          <p>Here is how I picture it. AI capability is on one axis. Orthogonal to it there is a plane, and in that plane there are two perpendicular axes.</p>
          <p>One is the human axis. On one end are the problems humans care about. On the other end is understanding: if the AI solves it, the human cares about understanding the solution. The other axis is verification. It has less to do with the human spirit, and it holds regardless of capability.</p>
          <AxesDiagram />
        </section>

        <section>
          <h2>The verification axis</h2>
          <p>Even if the model gets really good and gets everything correct, a feedback loop that verifies things will still help. The example I keep thinking about is software that depends strongly on a piece of math. The math describes what you want, and the software is an implementation of it.</p>
          <p>Say you translate that math into a formally verified version, in something like Lean. Then you want a deterministic engine that sits between Lean and the software. There’s no strict direction to it: it can go from the math to the software, or from the software back to the math.</p>
          <ProofLoopDiagram />
          <p>And having the loop isn’t enough. All of it runs on hardware, and it needs to be fast.</p>
          <p>Regardless of how good the models get, a loop like that would keep the software consistent with the math, as long as the formal version says what you meant. We haven’t built this. I think it’s an interesting feedback loop to think about going forward.</p>
        </section>

        <section>
          <h2>The human axis</h2>
          <p>Say we do build a provenance tracker. We might find that the model already knew about SINDy and MuJoCo, and I didn’t need to tell it anything. My directions wouldn’t matter.</p>
          <p>What does matter is that I could give them. If you can give high-level directions across a very broad space of ideas, you possess a broad space of ideas. So when models get very, very capable, you have many problems to think about and have fun with. That’s the cloud of dots in the picture above.</p>
          <p>I think the problem space needs to keep getting richer for humans to actually collaborate with AI in the future. Which means you need to work on your deep fundamental knowledge, and on your understanding of various ideas and directions.</p>
          <p>Then there’s the other end of the axis, understanding what happened. With a movie, maybe later anyone could direct it, the movie would be good, and there’s nothing much to understand. In scientific domains, it might matter a lot more.</p>
        </section>

        <section>
          <h2>Two directions for science</h2>
          <p>Scientific domains are also where that loop between the math and the software matters. People are already thinking in this direction.</p>
          <p>One is <a href="https://arxiv.org/abs/2602.22631" target="_blank" rel="noopener noreferrer">TorchLean</a>. It’s a PyTorch-style framework inside Lean, where you can write a neural network, run it, and prove things about it. That includes physics-informed networks. Its authors say themselves that it isn’t trying to compete with PyTorch on speed.</p>
          <p>The other is <a href="https://github.com/anthropics/rattle" target="_blank" rel="noopener noreferrer">Rattle</a>, by Anthropic. It’s a Rust-like language, so it goes for memory safety and speed, and you can also prove that a program does what it’s supposed to do. The proofs are written in Anthropic’s own proof assistant, which is similar to Lean. But it’s a research preview on GitHub: it hasn’t been security audited, and Anthropic says not to use it in production.</p>
          <p>So neither one is the finished answer, but I think they’re two directions to think about, particularly for scientific machine learning. There, the math is what you care about, and the software has to stay true to it. That’s why this matters for scientific domains.</p>
        </section>
      </article>
    </Layout>
  )
}
