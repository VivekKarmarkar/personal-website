import { Link } from 'react-router-dom'
import BackToWriting from '../../components/BackToWriting'
import Layout from '../../components/Layout'
import StepsChart from './StepsChart'
import { DreamDiagram, KeysDiagram, TodayDiagram } from './DreamDiagrams'

export default function DreamArchitecture() {
  return (
    <Layout>
      <article className="mx-auto max-w-[704px] px-4 py-10 sm:py-16 prose-medium [&_p]:text-pretty">
        <header className="mb-8">
          <div className="mb-6"><BackToWriting /></div>
          <h1 className="mb-4! text-[clamp(1.75rem,7.5vw,2.5rem)]! text-balance">The Dream Architecture</h1>
          <p className="mb-4! text-dark-muted!">One conversation on my phone, and everything else in the cloud.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-dark-muted">
            <span className="font-medium text-dark-text">Vivek Karmarkar</span>
            <time dateTime="2026-12-28">28 December 2026</time>
            <span className="rounded-full border border-dark-muted/40 px-3 py-1">agentic AI</span>
          </div>
        </header>

        <section>
          <p>In the summer of 2026, I was walking around Manhattan and doing my PhD research work. I would send a voice note from my phone, and an orchestrator Claude Code session would pick it up and get to work while I kept walking. In about five weeks in New York, my watch counted 957,104 steps. That’s nearly a million, even with nine days of missing data.</p>
          <StepsChart />
        </section>

        <section>
          <h2>The laptop had to stay open</h2>
          <p>There was one bottleneck. That session was running on my laptop, so the laptop had to be open the whole time. I had to switch it on, keep things hosted on it, and live with the noise it makes. I basically wanted the same architecture, but with my laptop shut.</p>
          <p>A lot of that works now. <Link to="/writing/claude-code-projects-getting-started">My projects can run in the cloud</Link>, and I talk to them from my phone. Even the step counts in that graph came back through the cloud, without my laptop.</p>
          <p>So say the laptop is closed. What are the remaining bottlenecks? Mostly, it’s context switching: going from one project to another, and between Claude and Codex.</p>
          <p>This isn’t a guide to setting any of this up. It’s about the idea I’m aiming towards.</p>
        </section>

        <section>
          <h2>The dream</h2>
          <p>All I do is talk from my phone, with a voice note or in a live conversation, to one main orchestrator. It runs all the time on a cloud computer. It’s very intelligent, it has memory, and it understands emotions. Below it there is a Claude Code orchestrator and a Codex orchestrator, and those orchestrate the projects.</p>
          <DreamDiagram />
          <p><strong>Why one orchestrator?</strong> Because I want one surface. I don’t want to keep switching context between apps, sessions and projects. I talk in one place, and the orchestrator manages the layers below.</p>
          <p><strong>Why two vendors?</strong> Because I don’t want to be locked into Anthropic or OpenAI. They’re similar, but each has distinct things that I like. Right now, GPT 6.3 Astra understands audio and video natively, and Codex can generate sound without needing an ElevenLabs MCP. On the other side, I prefer how a Claude Code project works, with an orchestrator that starts its own threads. In terms of communication, I’d say Opus 5.6 and GPT 6.3 Astra are on par, but a few months ago I would have said GPT was better. The strengths keep changing, and I want both.</p>
          <p>Even if both are very, very good, I want one to verify the other. I think it’s easier, initially, for an AI to verify an AI’s work before the human gets involved. So Claude and Codex would check each other’s work, back and forth, until they’re both satisfied. Then it comes to me.</p>
          <p><strong>Why voice and the cloud?</strong> For high throughput. Voice is more natural than typing, and I can speak much faster than I can type. And because I’m doing voice from my phone, it doesn’t restrict my mobility or keep me desk-bound. That’s the way I’d like to live.</p>
          <p>Then there are the costs that go away. There’s no laptop to switch on, boot up and switch off every time. There’s no context switching to manage, and no recap each time I come back to something. Those costs are gone.</p>
        </section>

        <section>
          <h2>How much of it is real</h2>
          <p>Some of it is. My custom harness, which gives the AI what it needs to do the work, already runs in the cloud in Claude Code projects. Each project has its own orchestrator, its own threads and its own memory.</p>
          <TodayDiagram />
          <p>The rest is still a hope. I don’t have one orchestrator that sits above all my projects, never stops, remembers everything, and directs both Claude Code and Codex. I also haven’t run my harness in Codex’s cloud yet.</p>
        </section>

        <section>
          <h2>Building for what comes next</h2>
          <p>I can’t control what gets released next, or when. I can control how I build. I’m trying to build systems that are forward compatible, meaning that with new models and new harnesses, things should easily transfer over.</p>
          <p>For me, that comes down to three pieces. The environment holds the hard requirements. <Link to="/claude-code-os">Claude Code OS</Link> is the blueprint for my custom harness: the skills, MCPs, hooks and workflows that give the AI what it needs to do the work. Cloud setup is the installation. Those are the keys.</p>
          <KeysDiagram />
          <p>If an orchestrator that sits above projects is released tomorrow, this entire thing should transfer to it. I can’t test that yet, because I don’t have that orchestrator. But if you know what you’re aiming towards, the small tests can always be done along the way.</p>
          <p>The same keys should open the next door.</p>
        </section>
      </article>
    </Layout>
  )
}
