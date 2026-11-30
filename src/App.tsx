import { useState } from 'react';
import {
  ArrowUpRight,
  Blocks,
  Check,
  Copy,
  ChevronRight,
  Code2,
  Command,
  ExternalLink,
  Gamepad2,
  LayoutDashboard,
  MessageCircle,
  MoveRight,
  Plus,
  Server,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from 'lucide-react';type AppView = 'landing' | 'workspace' | 'pricing';

type ServiceCardProps = {
  icon: typeof MessageCircle;
  iconClassName: string;
  eyebrow: string;
  title: string;
  description: string;
  detail: string;
  status: string;
  actionLabel: string;
  href?: string;
};

const services: ServiceCardProps[] = [
  {
    icon: MessageCircle,
    iconClassName: 'service-icon-discord',
    eyebrow: 'Community hub',
    title: 'Discord',
    description: 'Build a welcoming home for your players, creators, and community.',
    detail: 'discord.gg/q7j3uzN74',
    status: 'Invite link active',
    actionLabel: 'Open Discord',
    href: 'https://discord.gg/q7j3uzN74',
  },
  {
    icon: Wallet,
    iconClassName: 'service-icon-venmo',
    eyebrow: 'Payments & support',
    title: 'Venmo',
    description: 'Keep supporter payments and project contributions easy to find.',
    detail: '@Nexora-Studios',
    status: 'Handle active',
    actionLabel: 'Copy handle',
  },
];
  function App() {
  const [view, setView] = useState<AppView>('landing');

  return (
    <main className="app-shell">
      {view === 'landing' ? (
        <LandingView onEnter={() => setView('workspace')} onPricing={() => setView('pricing')} />
      ) : (
        view === 'pricing' ? <PricingView onBack={() => setView('landing')} /> : <WorkspaceView onBack={() => setView('landing')} />
      )}
    </main>
  );
}function LandingView({ onEnter, onPricing }: { onEnter: () => void; onPricing: () => void }) {
  return (
    <section className="landing-screen">
      <div className="landing-backdrop" aria-hidden="true">
        <img src="/assets/image.png" alt="" />
        <div className="backdrop-vignette" />
        <div className="backdrop-glow backdrop-glow-one" />
        <div className="backdrop-glow backdrop-glow-two" />
        <div className="light-sweep" />
      </div>

      <header className="site-header content-width">
        <button className="brand-lockup" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Nexora Studios home">
          <span className="brand-mark"><Sparkles size={17} strokeWidth={1.8} /></span>
          <span>
            <strong>NEXORA</strong>
            <small>STUDIOS</small>
          </span>
        </button>
        <div className="landing-header-actions"><button className="text-button header-pricing" onClick={onPricing}>Pricing <ArrowUpRight size={14} /></button><div className="header-status"><span className="status-dot" /> Systems online</div></div>
      </header>

      <div className="hero-content content-width">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span /> Digital worlds, built together</p>
          <h1>Build something<br /><em>worth joining.</em></h1>
          <p className="hero-description">Nexora Studios brings ambitious Discord communities and Minecraft servers to life with a little more wonder.</p>
          <div className="hero-actions">
            <button className="primary-button" onClick={onEnter}>
              Enter workspace <ArrowUpRight size={17} />
            </button>
            <button className="text-button" onClick={() => document.getElementById('capabilities')?.scrollIntoView({ behavior: 'smooth' })}>
              See what we do <MoveRight size={16} />
            </button>
          </div>
        </div>

        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-core"><Command size={30} strokeWidth={1.4} /></div>
          <span className="orbit-star orbit-star-one">✦</span>
          <span className="orbit-star orbit-star-two">✦</span>
        </div>
      </div>

      <div className="landing-bottom content-width" id="capabilities">
        <div className="scroll-cue"><span className="scroll-line" /> Scroll to explore</div>
        <div className="capability-strip">
          <Capability icon={MessageCircle} label="Discord" detail="Communities" />
          <Capability icon={Gamepad2} label="Minecraft" detail="Servers" />
          <Capability icon={Code2} label="Advanced" detail="Development" />
          <Capability icon={Users} label="Growing" detail="Together" />
        </div>
      </div>
    </section>
  );
}

function Capability({ icon: Icon, label, detail }: { icon: typeof MessageCircle; label: string; detail: string }) {
  return (
    <div className="capability">
      <Icon size={22} strokeWidth={1.5} />
      <span><strong>{label}</strong><small>{detail}</small></span>
    </div>
  );
}function PricingView({ onBack }: { onBack: () => void }) {
  const plans: { icon: typeof MessageCircle; category: string; title: string; description: string; usd: string; eur: string; note?: string }[] = [
    { icon: MessageCircle, category: 'Community', title: 'Discord Server', description: 'A welcoming Discord home for your community.', usd: '$0.99', eur: '€0.91' },
    { icon: Blocks, category: 'Minecraft', title: 'Minecraft Plugin', description: 'A custom plugin to add something special to your server.', usd: '$3.99', eur: '€3.65' },
    { icon: Server, category: 'Hosting & setup', title: 'Full Server', description: 'A complete Minecraft server tailored to your community.', usd: '$29.99', eur: '€27.47', note: 'Average price. Final cost depends on server size.' },
  ];

  return (
    <section className="pricing-screen">
      <header className="workspace-header content-width">
        <button className="brand-lockup" onClick={onBack} aria-label="Back to Nexora Studios home">
          <span className="brand-mark"><Sparkles size={17} strokeWidth={1.8} /></span>
          <span><strong>NEXORA</strong><small>STUDIOS</small></span>
        </button>
        <button className="text-button" onClick={onBack}><MoveRight size={15} /> Back home</button>
      </header>
      <div className="pricing-content content-width">
        <div className="pricing-intro">
          <p className="eyebrow"><span /> Simple, transparent pricing</p>
          <h2>Build your world.<br /><em>Know the cost.</em></h2>
          <p className="workspace-description">Choose the support your community needs. Prices are shown in USD and EUR.</p>
        </div>
        <div className="pricing-grid">
          {plans.map(({ icon: Icon, category, title, description, usd, eur, note }) => (
            <article className="pricing-card" key={title}>
              <div className="pricing-icon"><Icon size={21} strokeWidth={1.7} /></div>
              <span className="section-label">{category}</span>
              <h3>{title}</h3>
              <p className="pricing-description">{description}</p>
              <div className="pricing-values">
                <div><strong>{usd}</strong><span>USD</span></div>
                <div><strong>{eur}</strong><span>EUR</span></div>
              </div>
              {note && <p className="pricing-note">{note}</p>}
              <a className="pricing-contact" href="https://discord.gg/q7j3uzN74" target="_blank" rel="noreferrer">Ask about this service <ExternalLink size={14} /></a>
            </article>
          ))}
        </div>
        <p className="pricing-footnote">Need a server sized to your community? <a href="https://discord.gg/q7j3uzN74" target="_blank" rel="noreferrer">Let’s talk on Discord <ArrowUpRight size={13} /></a></p>
      </div>
    </section>
  );
}

function WorkspaceView({ onBack }: { onBack: () => void }) {
  return (
    <section className="workspace-screen">
      <header className="workspace-header content-width">
        <button className="brand-lockup" onClick={onBack} aria-label="Back to Nexora Studios home">
          <span className="brand-mark"><Sparkles size={17} strokeWidth={1.8} /></span>
          <span><strong>NEXORA</strong><small>STUDIOS</small></span>
        </button>
        <div className="workspace-header-right">
          <span className="workspace-breadcrumb"><LayoutDashboard size={15} /> Command center</span>
          <button className="icon-button" onClick={onBack} aria-label="Close workspace"><X size={18} /></button>
        </div>
      </header>

      <div className="workspace-content content-width">
        <div className="workspace-intro">
          <div>
            <p className="eyebrow"><span /> Nexora workspace</p>
            <h2>Make your world<br /><em>feel alive.</em></h2>
            <p className="workspace-description">Your central space for building, managing, and growing the places your community calls home.</p>
          </div>
          <div className="workspace-identity">
            <div className="identity-avatar">N</div>
            <div><span>Workspace</span><strong>Nexora Studios</strong></div>
            <span className="online-pill"><span className="status-dot" /> Online</span>
          </div>
        </div>

        <div className="overview-grid">
          <div className="overview-card overview-card-main">
            <div className="card-heading"><span className="section-label">Your ecosystem</span><span className="live-label"><span className="status-dot" /> Live</span></div>
            <div className="ecosystem-visual">
              <div className="ecosystem-node node-discord"><MessageCircle size={19} /><span>Discord</span></div>
              <div className="ecosystem-line line-left" />
              <div className="ecosystem-core"><Blocks size={24} /><small>NX</small></div>
              <div className="ecosystem-line line-right" />
              <div className="ecosystem-node node-minecraft"><Gamepad2 size={19} /><span>Minecraft</span></div>
            </div>
            <div className="card-footer"><span>Two worlds. One connected community.</span><ChevronRight size={16} /></div>
          </div>
          <div className="stat-card"><span className="stat-icon"><Users size={18} /></span><small>Community reach</small><strong>—</strong><span className="muted-stat">Connect Discord to begin</span></div>
          <div className="stat-card"><span className="stat-icon"><Server size={18} /></span><small>Active servers</small><strong>—</strong><span className="muted-stat">Your server overview</span></div>
        </div>

        <div className="section-heading"><div><span className="section-label">Connect your services</span><h3>Bring everything together.</h3></div><button className="small-outline-button"><Plus size={15} /> Add service</button></div>
        <div className="service-grid">
          {services.map((service) => <ServiceCard key={service.title} {...service} />)}
        </div>

        <div className="workspace-footer-note"><ShieldCheck size={16} /><span>Your workspace is private and secure.</span><span className="footer-divider" /><span>More tools are on the way.</span></div>
      </div>
    </section>
  );
}

function ServiceCard({ icon: Icon, iconClassName, eyebrow, title, description, detail, status, actionLabel, href }: ServiceCardProps) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(detail);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 1800);
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <article className="service-card">
      <div className={`service-icon ${iconClassName}`}><Icon size={23} strokeWidth={1.8} /></div>
      <div className="service-card-copy"><span className="section-label">{eyebrow}</span><h4>{title}</h4><p>{description}</p><code className="service-detail">{detail}</code></div>
      <div className="service-card-bottom"><span className={`service-status ${copyStatus === 'error' ? 'service-status-error' : ''}`}><span className="status-dot" /> {copyStatus === 'error' ? 'Copy unavailable' : status}</span>{href ? <a className="service-button" href={href} target="_blank" rel="noreferrer">{actionLabel} <ExternalLink size={14} /></a> : <button className="service-button" onClick={handleCopy}>{copyStatus === 'copied' ? 'Copied' : actionLabel} {copyStatus === 'copied' ? <Check size={15} /> : <Copy size={14} />}</button>}</div>
    </article>
  );
}

export default App;
