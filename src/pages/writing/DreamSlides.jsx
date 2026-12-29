// The three slides of "The dream architecture". Wide screens show the slide itself.
// Phones get the same words, colors and icons stacked, because the slide's text is too small there.
const src = n => `/dream-architecture/slide-${n}.svg`

// Where each icon sits on its slide (slides are 792 x 612): x, y, width, height.
const icons = {
  voice: [1, 269, 143, 60, 34],
  network: [1, 245, 270, 61, 34.5],
  claude: [1, 112.2, 379.5, 43, 31],
  codex: [1, 447.5, 378.3, 41.5, 33.7],
  folder: [1, 449.7, 478.7, 37.1, 28.9],
  greenFolder: [1, 115.2, 478.9, 37.1, 28.9],
  globe: [3, 98.7, 187.2, 33.6, 33.8],
  code: [3, 94.8, 293.8, 41.4, 33.4],
}

function Icon({ name }) {
  const [slide, x, y, w, h] = icons[name]
  return (
    <svg viewBox={`${x} ${y} ${w} ${h}`} style={{ height: 34, width: (34 * w) / h }} aria-hidden="true">
      <image href={src(slide)} width="792" height="612" />
    </svg>
  )
}

function Box({ icon, title, text, status, tone = '', className = '' }) {
  return (
    <div className={`da-box ${status === 'hope' ? 'da-hope' : ''} ${tone} ${className}`}>
      {status && <span className={`da-status da-${status}`}>{status}</span>}
      <Icon name={icon} />
      <div>
        <strong>{title}</strong>
        <span>{text}</span>
      </div>
    </div>
  )
}

const Arrow = ({ solid }) => (
  <svg viewBox="0 0 12 26" className={solid ? 'da-arrow da-solid' : 'da-arrow'} aria-hidden="true">
    <path d="M6 0V19" /><path d="M2 18H10L6 25Z" />
  </svg>
)

function Slide({ n, title, byline, alt, children }) {
  return (
    <figure className="da-slide">
      <img src={src(n)} alt={alt} width="792" height="612" className="hidden sm:block" />
      <div className="da-stack sm:hidden">
        <p className="da-title">{title}</p>
        {byline && <p className="da-byline">{byline}</p>}
        <hr />
        {children}
        <p className="da-key">Solid = exists today, dashed = still a hope</p>
      </div>
    </figure>
  )
}

export function DreamSlide() {
  return (
    <Slide n={1} title="The dream architecture" byline="by Vivek Karmarkar, Codex and Claude Code"
      alt="Slide 1. Vivek talks from a phone, by voice, to one main orchestrator in the cloud. It directs a Claude Code orchestrator and a Codex orchestrator, each above its own projects. Vivek’s voice and the Claude Code projects exist today; the rest is a hope.">
      <Box icon="voice" title="Vivek" text="talks from a phone, by voice" status="today" tone="da-yellow" />
      <Arrow />
      <div className="da-cloud">
        <p>In the cloud</p>
        <Box icon="network" title="One main orchestrator" text="always running, remembers everything, understands emotions" status="hope" />
        <div className="da-columns da-two-rows">
          <div>
            <Arrow />
            <Box icon="claude" title="Claude Code" text="orchestrator above its projects" status="hope" />
            <Arrow />
            <Box icon="greenFolder" title="Claude Code projects" text="already use the harness" status="today" tone="da-green" />
          </div>
          <div>
            <Arrow />
            <Box icon="codex" title="Codex" text="orchestrator above its projects" status="hope" />
            <Arrow />
            <Box icon="folder" title="Codex projects" text="using the same harness" status="hope" />
          </div>
        </div>
      </div>
    </Slide>
  )
}

const today = [
  'The harness runs in the cloud, in Claude Code projects',
  'Each project has its own orchestrator',
  'It starts separate threads to do the work',
  'Each project keeps its own memory',
]
const hope = [
  'One orchestrator above all projects',
  'It never stops running, and it remembers everything',
  'It understands emotions',
  'It directs both Claude Code and Codex',
]

export function TodaySlide() {
  return (
    <Slide n={2} title="What exists today, and what is still a hope"
      alt={`Slide 2. Today: ${today.join('; ')}. Still a hope: ${hope.join('; ')}.`}>
      <div className="da-list da-green">
        <Icon name="claude" />
        <strong>Today</strong>
        <ul>{today.map(t => <li key={t}><span aria-hidden="true">✔</span>{t}</li>)}</ul>
      </div>
      <Arrow />
      <div className="da-list da-hope">
        <Icon name="network" />
        <strong>Still a hope</strong>
        <ul>{hope.map(t => <li key={t}><span aria-hidden="true">○</span>{t}</li>)}</ul>
      </div>
    </Slide>
  )
}

export function KeysSlide() {
  return (
    <Slide n={3} title="The same keys should open the next door"
      alt="Slide 3. Three keys to the harness: the environment (hard requirements), claude-code-os (the blueprint) and cloud-setup (the installation). A project’s orchestrator uses these keys now. An orchestrator above projects should be able to use the same keys. Forward compatibility: when a new model or harness arrives, move the keys instead of rebuilding.">
      <div className="da-keys">
        <p>The keys to the harness</p>
        <Box icon="globe" title="Environment" text="hard requirements" tone="da-purple" />
        <Box icon="code" title="claude-code-os" text="the blueprint" tone="da-blue" />
        <Box icon="greenFolder" title="cloud-setup" text="the installation" tone="da-green" />
      </div>
      <div className="da-columns">
        <div>
          <Arrow solid />
          <Box icon="claude" title="A project’s orchestrator" text="uses these keys now" status="today" tone="da-green" />
        </div>
        <div>
          <Arrow />
          <Box icon="network" title="An orchestrator above projects" text="should be able to use the same keys" status="hope" />
        </div>
      </div>
      <p className="da-principle"><strong>Forward compatibility:</strong> when a new model or harness arrives, move the keys instead of rebuilding.</p>
    </Slide>
  )
}
