import { useState } from 'react';
import { ArrowUpRight, ArrowDown, Github, Menu, X } from 'lucide-react';

const projects = [
  { number: '01', name: 'VALO Community', category: 'Community · Product', description: 'A community-focused digital experience, shaped around helping people find their place and connect.', status: 'Selected exploration', type: 'community' },
  { number: '02', name: 'NetPulse', category: 'Systems · Dashboard', description: 'An exploration of how network information can become easier to scan, understand, and act on.', status: 'Selected exploration', type: 'network' },
  { number: '03', name: 'GreenGrid Solar', category: 'Web · Sustainability', description: 'A web concept for making solar energy information feel more approachable and accessible.', status: 'Selected exploration', type: 'energy' }
];

const principles = [
  ['01', 'Understand the system', 'Start with the real problem, the people involved, and the constraints that shape the work.'],
  ['02', 'Make the next step clear', 'Turn complexity into useful interfaces, understandable information, and thoughtful interactions.'],
  ['03', 'Keep learning in public', 'Build, test, refine, and share the work instead of waiting for a perfect first version.']
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" id="top">
      <div className="announcement"><span>PARTHIV BINISH</span><span>TECHNOLOGY / PRODUCT / BUILDING</span></div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Parthiv home">PB<span>.</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'}>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>Get in touch <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="blue-dot"/> TECHNOLOGY PROFESSIONAL & BUILDER</p>
            <h1>Making sense<br/>of <span>complexity.</span></h1>
            <div className="hero-lower">
              <p className="hero-description">I’m Parthiv — interested in the space between technology, product thinking, and the experiences people use every day.</p>
              <div className="hero-links"><a className="primary-link" href="#work">Explore my work <ArrowUpRight size={17}/></a><a className="text-link" href="#about">A little about me <ArrowDown size={14}/></a></div>
            </div>
          </div>
          <div className="hero-aside" aria-label="Personal introduction">
            <div className="aside-top"><span>01 — 03</span><span>BASED IN INDIA</span></div>
            <div className="monogram" aria-hidden="true"><span>P</span><i>B</i></div>
            <div className="aside-bottom"><span>OBSERVE.</span><span>UNDERSTAND.</span><span>BUILD.</span></div>
            <p className="aside-note">Curiosity is the starting point.<br/>Clarity is the goal.</p>
          </div>
          <div className="hero-foot"><span>PORTFOLIO / 2026</span><span>SCROLL TO EXPLORE ↓</span></div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="section-label"><span>01 / ABOUT</span><span>A PRACTICAL POINT OF VIEW</span></div>
          <div className="about-grid">
            <h2>Curious about<br/>how things <em>work.</em></h2>
            <div className="about-copy">
              <p className="standfirst">I enjoy understanding the systems behind technology — and finding ways to make them easier for people to use.</p>
              <p>Working in network operations has taught me to value reliability, clear communication, and the details that keep things running. Alongside that, I explore product ideas and build web experiences to keep learning by doing.</p>
              <p>This portfolio brings those interests together: practical experience, selected explorations, and the direction I’m growing towards.</p>
              <a className="inline-link" href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <div className="facts-row"><div><span>01 / EXPERIENCE</span><b>Network Operations</b></div><div><span>02 / INTERESTS</span><b>Technology & Product</b></div><div><span>03 / EDUCATION</span><b>Bachelor of Computer Applications</b></div><div><span>04 / LOCATION</span><b>Hyderabad, India</b></div></div>
        </section>

        <section className="work-section section-wrap" id="work">
          <div className="section-label"><span>02 / SELECTED WORK</span><span>PROJECTS & EXPLORATIONS</span></div>
          <div className="work-intro"><h2>Things I’ve been<br/><em>working on.</em></h2><p>A few directions I’ve explored across community, systems, and the web. These are works in progress, presented as a snapshot of what I’m interested in building.</p></div>
          <div className="project-list">
            {projects.map(project => <article className="project-row" key={project.number}>
              <span className="project-number">{project.number}</span>
              <div className={'project-visual ' + project.type} aria-hidden="true"><div className="visual-grid"/><span>{project.number}</span><b>{project.type === 'community' ? 'CONNECT' : project.type === 'network' ? 'SIGNAL' : 'ENERGY'}</b></div>
              <div className="project-info"><span className="project-category">{project.category}</span><h3>{project.name}</h3><p>{project.description}</p><span className="project-status">{project.status}</span></div>
              <span className="project-arrow" aria-hidden="true"><ArrowUpRight/></span>
            </article>)}
          </div>
          <p className="work-footnote">A small selection — more as the work develops.</p>
        </section>

        <section className="approach-section section-wrap" id="approach">
          <div className="section-label"><span>03 / APPROACH</span><span>HOW I LIKE TO WORK</span></div>
          <div className="approach-grid"><h2>Thoughtful<br/>by <em>design.</em></h2><div className="principle-list">{principles.map(([number, title, description]) => <article className="principle-row" key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div><ArrowUpRight size={17}/></article>)}</div></div>
        </section>

        <section className="experience-band">
          <div className="section-label"><span>04 / EXPERIENCE</span><span>THE FOUNDATION</span></div>
          <div className="experience-content"><div className="experience-index">TCS<span> / </span>NETWORK OPERATIONS</div><div><p className="eyebrow">LEARNING FROM REAL-WORLD SYSTEMS</p><h2>Reliability is built<br/>into the details.</h2><p>My experience at Tata Consultancy Services has shaped how I think about technology: understand dependencies, pay attention to signals, communicate clearly, and respect the systems people rely on.</p></div></div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="section-label"><span>05 / CONTACT</span><span>START A CONVERSATION</span></div>
          <div className="contact-grid"><h2>Have something<br/>in <em>mind?</em></h2><div className="contact-copy"><p>I’m always interested in thoughtful ideas, interesting problems, and opportunities to learn or build alongside good people.</p><a className="contact-button" href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">Find me on GitHub <ArrowUpRight size={18}/></a><span className="contact-caption">OPEN TO CONNECTING · GITHUB</span></div></div>
        </section>
      </main>
      <footer className="site-footer"><a className="wordmark" href="#top">PB<span>.</span></a><span>© 2026 PARTHIV BINISH</span><a href="#top">BACK TO TOP ↑</a></footer>
    </div>
  );
}