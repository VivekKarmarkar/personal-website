import { Link } from 'react-router-dom'
import BackToWriting from '../../components/BackToWriting'
import Layout from '../../components/Layout'
import CloudFlowDiagram from './CloudFlowDiagram'

export default function ClaudeCodeProjects() {
  return (
    <Layout>
      <article className="mx-auto max-w-[704px] px-4 py-10 sm:py-16 prose-medium [&_p]:text-pretty">
        <header className="mb-8">
          <div className="mb-6"><BackToWriting /></div>
          <h1 className="mb-4! text-[clamp(1.75rem,7.5vw,2.5rem)]! text-balance">
            Claude Code Projects and Cloud Sessions — Getting Started
          </h1>
          <p className="mb-4! text-dark-muted!">Talking to an orchestrator from my phone, with my laptop shut.</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-dark-muted">
            <span className="font-medium text-dark-text">Vivek Karmarkar</span>
            <time dateTime="2026-12-26">26 December 2026</time>
            <span className="rounded-full border border-dark-muted/40 px-3 py-1">devrel</span>
          </div>
        </header>

        <section>
          <h2>Finding it</h2>
          <p>I have a Claude Code skill, <code>/cc-team-summarized-tweets</code>, that goes through the Claude Code team’s tweets and gives me a short, plain summary of what’s new. A couple of months ago it brought up Boris Cherny’s setup with Claude Code projects and cloud sessions. The architecture Boris was talking about was an orchestrator creating its own threads and sessions to handle very complicated, integrated work. I really wanted that, without needing my laptop.</p>
          <p>But I couldn’t find it. I went to the phone app and clicked on projects, and it looked like the old projects, which I had already tried and did not like. Then I ran my skill again, saw the same discussion, and thought maybe I’d missed something. On claude.ai/code, projects looked a little different, but I had to really look, because the UI was not clear enough. It was while talking to another Claude Code session that I saw that it’s in beta, that Claude Code acts as a coordinator, and that it can run in the cloud. Okay, great.</p>
        </section>

        <section>
          <h2>What I wanted</h2>
          <p>I wanted to shut my laptop and use voice mode on my phone to talk to an orchestrator Claude Code. I give it a high level instruction and some context, and it spawns its own sessions and handles things.</p>
          <p>On my computer, this usually involves multiple Claude Code sessions talking to each other, and me talking to one session I call the orchestrator. It still doesn’t recognize itself as an orchestrator, so I turn out to be the main orchestrator. My laptop has to be open. I launch all these sessions with different colors, make sure everything is connected on remote control, and connect the orchestrator session to Telegram so I can send it voice notes.</p>
          <p>With a project in the cloud, it looks like this:</p>
          <CloudFlowDiagram />
        </section>

        <section>
          <h2>A small, bounded test</h2>
          <p>I needed a test that was small, clean and easy enough to get started. I explore many things that have their own websites. I call them human initiated projects, and ideally I want them integrated into my personal website. So I picked one: AudioBench, my very small scale test of GPT 6.3’s audio understanding.</p>
          <p>I didn’t want just a simple integration into my current website template. This one needed something new designed: a bench icon that opens a page of cards, one for each benchmark. That’s a little different, but still simple enough to try.</p>
          <p>I found out that a cloud session wouldn’t have the skills and MCPs on my laptop. But they do exist in my <Link to="/claude-code-os">Claude Code OS</Link> repository. So I gave the project three repositories: AudioBench, my personal website and Claude Code OS. It could use the skills it needed, and also ship new skills and push them there, so that Claude Code on my computer can get them too.</p>
        </section>

        <section>
          <h2>What happened</h2>
          <p><Link to="/benchmarks">The bench</Link> is live, with AudioBench as its first card. The thread that built it used three of my skills: <code>port-reference-site</code>, <code>addon-feature</code> and <code>visual-verify</code>. Another thread wrote a new skill, <code>add-benchmark</code>, and pushed it to Claude Code OS. It hasn’t been tried on a second benchmark yet.</p>
          <p>I also wanted to see if it could see and verify things. It checked the live pages in a cloud browser, at phone and laptop sizes. For that, I first had to add my website’s domain to the allowed domains in the environment settings, so keep that step in mind.</p>
          <p>Then I sent one more voice note. One thread built <Link to="/writing">the page of cards for my writing</Link>, and another wrote this essay from what I said. I think it’s a nice way to get started.</p>
        </section>
      </article>
    </Layout>
  )
}
