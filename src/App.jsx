import { useEffect, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Cpu, ExternalLink, Github, Layers3, Network, Radio, Terminal, X } from "lucide-react";
import "./styles.css";

const systems = [
  { id: "network", code: "SYS_01", name: "Network operations", type: "LIVE SYSTEM", state: "OPERATIONAL", description: "Monitoring distributed infrastructure, investigating incidents and tracing issues across networks and service providers.", stack: ["ThousandEyes", "Cisco DNA Center", "vManage", "Nagios", "ServiceNow"], detail: "At TCS · TMNA project", metric: "Infrastructure / observability" },
  { id: "applications", code: "SYS_02", name: "Application engineering", type: "BUILD SYSTEM", state: "BUILDING", description: "Designing and developing web applications, APIs and tools with an emphasis on useful interfaces and reliable systems.", stack: ["React", "Node.js", "NestJS", "Python", "PostgreSQL"], detail: "Full-stack development", metric: "Interfaces / services / data" },
  { id: "security", code: "SYS_03", name: "Security & analytics", type: "ANALYSIS SYSTEM", state: "READY", description: "Exploring security analytics, system behaviour and the signals that reveal what is happening beneath an interface.", stack: ["Cybersecurity", "Python", "Linux", "Analytics"], detail: "BCA · Cyber Security Analytics", metric: "Signals / detection / insight" },
  { id: "projects", code: "SYS_04", name: "Selected builds", type: "PROJECT ARCHIVE", state: "5 MODULES", description: "A collection of experiments and shipped work across community platforms, computer vision, browser tooling, healthcare and solar infrastructure.", stack: ["VALO Community", "Face Detection", "Utharam Browser", "Chirackal", "Kerala Solar"], detail: "Independent projects & case studies", metric: "Concept → implementation" }
];

const projects = [
  { name: "VALO Community", kind: "COMMUNITY PLATFORM", desc: "A digital space built around community, identity and interaction.", tech: "Web application" },
  { name: "Face Detection", kind: "COMPUTER VISION", desc: "An applied computer-vision project exploring face detection workflows.", tech: "Python · Vision" },
  { name: "Utharam Browser", kind: "BROWSER EXPERIMENT", desc: "A browser-focused build exploring a more intentional browsing experience.", tech: "Application development" },
  { name: "Chirackal Ayurveda", kind: "HEALTHCARE CASE STUDY", desc: "A digital presence and structured experience for a healthcare business.", tech: "Web · Case study" },
  { name: "Kerala Solar", kind: "ENERGY PLATFORM", desc: "A solar-focused platform concept connecting services, information and users.", tech: "Web · Case study" }
];

function MachineGraphic({ active, onSelect, powered }) {
  return <div className={`machine-stage ${powered ? "is-powered" : "is-sleeping"}`}>
    <div className="stage-label stage-label-top"><span>FIG 01 / SYSTEM MAP</span><span>INTERACTIVE SCHEMATIC</span></div>
    <svg className="machine-svg" viewBox="0 0 760 600" role="img" aria-label="Interactive engineering system diagram">
      <defs>
        <linearGradient id="coreFill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d6f36a"/><stop offset="1" stopColor="#8da83d"/></linearGradient>
        <filter id="glow"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#252b28" strokeWidth=".7"/></pattern>
      </defs>
      <rect width="760" height="600" fill="url(#grid)" opacity=".6"/>
      <g className="orbit orbit-a"><ellipse cx="380" cy="294" rx="290" ry="158"/><ellipse cx="380" cy="294" rx="290" ry="158" transform="rotate(60 380 294)"/><ellipse cx="380" cy="294" rx="290" ry="158" transform="rotate(-60 380 294)"/></g>
      <g className="connections" fill="none" stroke="#5c6659" strokeWidth="1.2" strokeDasharray="4 7">
        <path d="M380 294 L175 150 L95 150"/><path d="M380 294 L585 150 L665 150"/><path d="M380 294 L175 438 L95 438"/><path d="M380 294 L585 438 L665 438"/>
      </g>
      <g className="flow-lines" fill="none" stroke="#d6f36a" strokeWidth="1.6"><path d="M380 294 L175 150 L95 150"/><path d="M380 294 L585 150 L665 150"/><path d="M380 294 L175 438 L95 438"/><path d="M380 294 L585 438 L665 438"/></g>
      <g className="core">
        <circle cx="380" cy="294" r="103" fill="none" stroke="#69745d" strokeWidth="1" strokeDasharray="2 8"/>
        <circle cx="380" cy="294" r="86" fill="#161c18" stroke="#6f8151" strokeWidth="1.2"/>
        <circle cx="380" cy="294" r="68" fill="url(#coreFill)" opacity=".12" stroke="#d6f36a" strokeWidth="1.2"/>
        <circle cx="380" cy="294" r="48" fill="#d6f36a" opacity=".08" filter="url(#glow)"/>
        <path d="M380 258 L411 276 L411 312 L380 330 L349 312 L349 276Z" fill="#d6f36a" fillOpacity=".12" stroke="#d6f36a" strokeWidth="1.5"/>
        <path d="M380 276 L395 285 L395 303 L380 312 L365 303 L365 285Z" fill="#d6f36a" fillOpacity=".45"/>
        <text x="380" y="365" textAnchor="middle" className="svg-core-label">CORE / P-B</text>
        <text x="380" y="385" textAnchor="middle" className="svg-micro">ENGINEERING ENGINE</text>
      </g>
      {systems.map((s, i) => {
        const coords = [{x:175,y:150},{x:585,y:150},{x:175,y:438},{x:585,y:438}][i];
        return <g key={s.id} className={`node node-${s.id} ${active === s.id ? "selected" : ""}`} onClick={() => onSelect(s.id)} role="button" tabIndex="0" onKeyDown={e => e.key === "Enter" && onSelect(s.id)}>
          <circle cx={coords.x} cy={coords.y} r="58" className="node-ring"/>
          <circle cx={coords.x} cy={coords.y} r="43" className="node-disc"/>
          <circle cx={coords.x} cy={coords.y} r="4" className="node-dot"/>
          <text x={coords.x} y={coords.y - 5} textAnchor="middle" className="node-index">0{i+1}</text>
          <text x={coords.x} y={coords.y + 13} textAnchor="middle" className="node-short">{["NET","APP","SEC","BUILD"][i]}</text>
          <text x={coords.x} y={coords.y + 79} textAnchor="middle" className="node-caption">{s.name.toUpperCase()}</text>
        </g>;
      })}
      <g className="axis-labels"><text x="25" y="28">X / 04</text><text x="710" y="28">Y / 02</text><text x="25" y="578">LOCAL NODE MAP</text><text x="710" y="578" textAnchor="end">REV. 2026</text></g>
    </svg>
    <div className="stage-label stage-label-bottom"><span>SELECT A NODE TO INSPECT</span><span className="signal-indicator"><i/> SIGNAL {powered ? "ACTIVE" : "STANDBY"}</span></div>
  </div>;
}

function App() {
  const [active, setActive] = useState("network");
  const [powered, setPowered] = useState(true);
  const [panel, setPanel] = useState("system");
  const [time, setTime] = useState(new Date());
  const selected = systems.find(s => s.id === active);
  useEffect(() => { const t = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(t); }, []);
  const selectSystem = id => { setActive(id); setPanel("system"); };
  return <main className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home"><span className="brand-mark">P<span>/</span></span><span>PARTHIV BINISH<small>ENGINEERING / PORTFOLIO</small></span></a>
      <nav className="top-nav"><a href="#systems">SYSTEMS</a><a href="#work">PROJECT LOG</a><a href="#about">ABOUT</a></nav>
      <div className="top-status"><span className="live-dot"/><span>ALL SYSTEMS {powered ? "ONLINE" : "STANDBY"}</span><span className="clock">{time.toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit",second:"2-digit"})}</span></div>
    </header>

    <section className="hero" id="home">
      <div className="hero-copy">
        <div className="eyebrow"><span>INDEPENDENT ENGINEER</span><span className="eyebrow-line"/></div>
        <h1>Building things.<br/><em>Understanding</em><br/>what makes them work.</h1>
        <p className="hero-description">I'm Parthiv — a developer with a network engineer's eye for systems. I work across infrastructure, applications and the details connecting them.</p>
        <div className="hero-actions"><a className="primary-action" href="#systems">EXPLORE THE ENGINE <ArrowDownRight size={15}/></a><a className="text-action" href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">GITHUB <ExternalLink size={13}/></a></div>
        <div className="hero-index"><span>01 — 04</span><span>SOFTWARE / NETWORK / SYSTEMS</span></div>
      </div>
      <div className="hero-side">
        <div className="side-note"><span className="note-number">[ A ]</span><p>Curiosity is the interface.<br/>Engineering is underneath.</p></div>
        <div className="side-coordinates"><span>LATENCY</span><strong>LOW</strong><span>ITERATION</span><strong>CONTINUOUS</strong></div>
      </div>
    </section>

    <section className="engine-section" id="systems">
      <div className="section-heading"><div><span className="eyebrow">01 / INTERACTIVE ENVIRONMENT</span><h2>The engineering engine<span>.</span></h2></div><button className={`power-button ${powered ? "on" : ""}`} onClick={() => setPowered(!powered)}><span className="power-glyph">⏻</span>{powered ? "ENGINE RUNNING" : "START ENGINE"}</button></div>
      <div className="engine-layout">
        <div className="machine-wrap"><MachineGraphic active={active} onSelect={selectSystem} powered={powered}/></div>
        <aside className="inspector">
          <div className="inspector-head"><span>INSPECTOR / {selected.code}</span><span className="inspector-icon"><Activity size={15}/></span></div>
          <div className="inspector-content">
            <div className="system-state"><i className={powered ? "state-on" : ""}/>{powered ? selected.state : "POWER DOWN"}</div>
            <span className="system-type">{selected.type}</span>
            <h3>{selected.name}</h3>
            <p>{selected.description}</p>
            <div className="inspector-divider"/>
            <span className="data-label">CONTEXT</span><strong className="context-value">{selected.detail}</strong>
            <span className="data-label">COMPONENTS / STACK</span>
            <div className="stack-list">{selected.stack.map(t => <span key={t}>{t}</span>)}</div>
            <div className="inspector-footer"><span>{selected.metric}</span><ArrowUpRight size={15}/></div>
          </div>
          <div className="inspector-tabs"><button className={panel === "system" ? "active" : ""} onClick={() => setPanel("system")}>SYSTEM INFO</button><button className={panel === "projects" ? "active" : ""} onClick={() => setPanel("projects")}>PROJECT FILES</button></div>
          {panel === "projects" && <div className="quick-projects">{projects.slice(0,3).map(p => <button key={p.name} onClick={() => document.getElementById("work").scrollIntoView({behavior:"smooth"})}>{p.name}<ArrowUpRight size={13}/></button>)}</div>}
        </aside>
      </div>
      <div className="system-legend"><span><i className="legend-active"/> ACTIVE NODE</span><span><i className="legend-path"/> DATA PATH</span><span><i className="legend-idle"/> STANDBY NODE</span><span className="legend-hint">THE MAP IS INTERACTIVE — SELECT A MODULE</span></div>
    </section>

    <section className="work-section" id="work">
      <div className="section-heading"><div><span className="eyebrow">02 / DEPLOYED & EXPERIMENTAL</span><h2>Project log<span>.</span></h2></div><span className="section-count">05 ENTRIES / SELECTED WORK</span></div>
      <div className="project-list">{projects.map((p,i) => <article className="project-row" key={p.name}><span className="project-number">0{i+1}</span><div className="project-main"><span className="project-kind">{p.kind}</span><h3>{p.name}</h3><p>{p.desc}</p></div><span className="project-tech">{p.tech}</span><ArrowUpRight className="project-arrow" size={19}/></article>)}</div>
    </section>

    <section className="about-section" id="about">
      <div className="about-left"><span className="eyebrow">03 / THE OPERATOR</span><h2>One foot in<br/>infrastructure.<br/><em>One in software.</em></h2></div>
      <div className="about-right"><p className="about-lead">I enjoy understanding systems from both sides — the infrastructure that keeps things connected and the software people actually use.</p><div className="about-facts"><div><span>EDUCATION</span><strong>BCA · Cyber Security Analytics</strong><small>2022 — 2025</small></div><div><span>CURRENT WORK</span><strong>Network Operations · TCS</strong><small>TMNA project</small></div><div><span>BUILDING WITH</span><strong>React · Python · Node · SQL</strong><small>And whatever the problem needs</small></div></div><a className="contact-link" href="mailto:hello@parthiv.app">START A CONVERSATION <ArrowUpRight size={16}/></a></div>
    </section>
    <footer className="footer"><span>PARTHIV BINISH © 2026</span><span>DESIGNED AS A SYSTEM / BUILT WITH INTENT</span><div><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github size={15}/></a><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><ExternalLink size={15}/></a></div></footer>
  </main>;
}
export default App;
