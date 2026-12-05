import { useEffect, useRef, useState } from 'react';
import { createServerRoom } from './scene/createServerRoom.js';
import { certifications, contactLinks, education, experience, interests, projects, skills } from './content.js';

const ports = [
  { id: '01', label: 'SYSTEMS', progress: 0.12 },
  { id: '02', label: 'BUILDS', progress: 0.4 },
  { id: '03', label: 'IDEAS', progress: 0.68 },
  { id: '04', label: 'NOW', progress: 0.94 }
];
const audiences = ['RECRUITER', 'CLIENT', 'DEVELOPER'];
const sectionLinks = [
  { id: 'systems', number: '01', label: 'SYSTEMS' },
  { id: 'builds', number: '02', label: 'BUILDS' },
  { id: 'ideas', number: '03', label: 'IDEAS' },
  { id: 'now', number: '04', label: 'NOW' },
  { id: 'contact', number: '05', label: 'CONTACT' }
];

function ScenePoster() {
  return (
    <div className="scene-poster" aria-hidden="true">
      <div className="poster-rack poster-rack-left" />
      <div className="poster-rack poster-rack-right" />
      <div className="poster-floor" />
      <svg className="poster-cable" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path d="M730 930 C 760 760 620 700 710 560 S 830 360 690 220 S 740 70 760 -40" />
      </svg>
    </div>
  );
}

function SectionHeading({ number, label, title, note }) {
  return (
    <div className="section-heading">
      <div className="section-index"><span>{number}</span><i />{label}</div>
      <div className="section-heading-main">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

function ExperienceList() {
  return (
    <div className="experience-list">
      {experience.map((item, index) => (
        <article className="experience-row" key={item.role + item.period}>
          <span className="row-index">0{index + 1}</span>
          <div className="experience-main">
            <p className="mono-label">{item.period}</p>
            <h3>{item.role}</h3>
            <p className="row-organisation">{item.organisation}</p>
            <p className="row-detail">{item.detail}</p>
            <div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
          <span className="row-mark">↗</span>
        </article>
      ))}
    </div>
  );
}

function BuildsList() {
  return (
    <div className="builds-list">
      {projects.map(project => (
        <article className="build-row" key={project.number}>
          <span className="row-index">{project.number}</span>
          <div className="build-main">
            <p className="mono-label">{project.kind}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="project-stack">{project.stack}</p>
            <div className="project-links"><a className="project-repository" href={project.href} target="_blank" rel="noreferrer">VIEW REPOSITORY ↗</a>{project.live && <a className="project-repository" href={project.live} target="_blank" rel="noreferrer">LIVE SERVICE ↗</a>}</div>
          </div>
          <span className="build-status">{project.status}</span>
        </article>
      ))}
      <p className="content-footnote">Statuses distinguish prototypes, ongoing foundations and planning studies from completed production systems.</p>
    </div>
  );
}

export default function App() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [activeSection, setActiveSection] = useState('systems');
  const [progress, setProgress] = useState(0);
  const [activePort, setActivePort] = useState(0);
  const [audience, setAudience] = useState(() => {
    try {
      const saved = window.localStorage.getItem('parthiv-audience');
      return audiences.includes(saved) ? saved : 'RECRUITER';
    } catch {
      return 'RECRUITER';
    }
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && canvasRef.current) {
      try {
        sceneRef.current = createServerRoom(canvasRef.current);
        setSceneReady(true);
      } catch (error) {
        console.warn('3D scene unavailable; using the static scene poster.', error);
      }
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!stageRef.current) return;
        const stage = stageRef.current;
        const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
        const next = Math.min(1, Math.max(0, (window.scrollY - stage.offsetTop) / travel));
        sceneRef.current?.setProgress(next);
        setProgress(next);
        let nearest = 0;
        ports.forEach((port, index) => {
          if (next >= port.progress - 0.045) nearest = index;
        });
        setActivePort(nearest);
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const targets = sectionLinks.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: '-18% 0px -58% 0px', threshold: [0, 0.15, 0.35, 0.6] });
    targets.forEach(target => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem('parthiv-audience', audience); } catch { /* Storage is optional. */ }
  }, [audience]);

  const jumpToPort = (port) => {
    if (!stageRef.current) return;
    const stage = stageRef.current;
    const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
    const top = stage.offsetTop + travel * port.progress;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const heroOpacity = Math.max(0, 1 - progress * 5.1);
  const portOpacity = Math.min(1, Math.max(0, (progress - 0.08) * 6.5));

  return (
    <main className="portfolio-shell">
      <a className="skip-link" href="#develop">Skip to content</a>
      <nav className="section-nav" aria-label="On this page">
        {sectionLinks.map(link => (
          <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'is-active' : ''}
            aria-current={activeSection === link.id ? 'location' : undefined}>
            <span>{link.number}</span><span className="section-nav-label">{link.label}</span>
          </a>
        ))}
      </nav>
      <section className="experience-stage" ref={stageRef} aria-label="Parthiv — Cold Open">
        <div className="scene-pin">
          <ScenePoster />
          <canvas ref={canvasRef} className={`scene-canvas ${sceneReady ? 'is-ready' : ''}`} aria-hidden="true" />
          <div className="scene-vignette" aria-hidden="true" />

          <header className="topline">
            <a className="wordmark" href="#top" aria-label="Parthiv, beginning">
              <span className="wordmark-mark">P<span>.</span></span>
              <span className="wordmark-name">PARTHIV BINISH</span>
            </a>
            <span className="topline-status"><i /> INDEPENDENT BY DESIGN</span>
            <span className="topline-index">FIELD RECORD / 001</span>
          </header>

          <div className="hero-copy" id="top" style={{ opacity: heroOpacity }}>
            <p className="eyebrow"><span>01</span> — COLD OPEN</p>
            <h1>Parthiv<span className="hero-period">.</span></h1>
            <p className="hero-role">Developer <span>/</span> Systems thinker</p>
            <p className="hero-statement">I build it, <em>and I know</em><br />how to keep it running.</p>
            <div className="hero-location">
              <span>HYDERABAD, INDIA</span><span className="location-rule" /><span>FROM IDUKKI, KERALA</span>
            </div>
          </div>

          <div className="follow-label" style={{ opacity: portOpacity }}>
            <span className="eyebrow">FOLLOW THE SIGNAL</span>
            <span className="follow-sub">A line through the work.</span>
          </div>
          <nav className="port-index" aria-label="Signal ports" style={{ opacity: portOpacity }}>
            <span className="port-index-heading">TRACE / 04 PORTS</span>
            {ports.map((port, index) => (
              <button className={`port-link ${activePort === index ? 'is-active' : ''}`} key={port.id}
                type="button" onClick={() => jumpToPort(port)} aria-pressed={activePort === index}
                aria-label={`Go to port ${port.id}: ${port.label}`}>
                <span className="port-number">{port.id}</span><span className="port-name">{port.label}</span><span className="port-indicator" />
              </button>
            ))}
          </nav>
          <div className="bottomline">
            <div className="scroll-cue" style={{ opacity: heroOpacity }}><span className="scroll-cue-line" /><span>SCROLL TO TRACE THE SIGNAL</span></div>
            <div className="scene-coordinate"><span>ROOM 01</span><span>42° / 07°</span><span className="coordinate-live">● LIVE FEED</span></div>
            <div className="progress-readout"><span>PATH</span><span>{String(Math.round(progress * 100)).padStart(2, '0')}%</span></div>
          </div>
          <div className="cable-caption" style={{ opacity: portOpacity }}><span className="cable-caption-dot" /><span>ONE SIGNAL. FOUR DIRECTIONS.</span></div>
        </div>
      </section>

      <section className="develop-section" id="develop">
        <div className="develop-cable" aria-hidden="true"><span /></div>
        <div className="develop-inner">
          <div className="develop-topline">
            <span>FIELD NOTES / PARTHIV BINISH</span>
            <span>DEVELOP — 02 / 05</span>
          </div>

          <div className="develop-intro">
            <p className="paper-eyebrow"><span>02</span> — DEVELOP</p>
            <h2>Built with intent.<br /><em>Run with care.</em></h2>
            <p className="intro-copy">I work across software and infrastructure — building useful things, understanding the systems beneath them, and caring about what happens after launch.</p>
          </div>

          <div className="audience-switch" aria-label="Choose how to read this portfolio">
            <span className="audience-label">READING AS</span>
            <div className="audience-options" role="group" aria-label="Audience">
              {audiences.map(option => (
                <button key={option} type="button" className={audience === option ? 'is-selected' : ''}
                  onClick={() => setAudience(option)} aria-pressed={audience === option}>{option}</button>
              ))}
            </div>
          </div>

          <div className={`sections-flow audience-${audience.toLowerCase()}`}>
          <section className="paper-section systems-section" id="systems">
            <SectionHeading number="01" label="SYSTEMS" title="Keeping things moving." note="Operations experience, the environments I work in, and the tools I use." />
            <div className="systems-layout">
              <div className="experience-column">
                <p className="mono-label">EXPERIENCE / RELEASE HISTORY</p>
                <ExperienceList />
              </div>
              <aside className="skills-column">
                <div className="skill-group">
                  <p className="mono-label">INFRASTRUCTURE & OPERATIONS</p>
                  <div className="skill-lines">{skills.operations.map(skill => <span key={skill}>{skill}</span>)}</div>
                </div>
                <div className="skill-group">
                  <p className="mono-label">SOFTWARE & DELIVERY</p>
                  <div className="skill-lines">{skills.engineering.map(skill => <span key={skill}>{skill}</span>)}</div>
                </div>
                <div className="education-block">
                  <p className="mono-label">EDUCATION</p>
                  <h3>{education.degree}</h3>
                  <p>{education.institution}</p>
                  <span>{education.period}</span>
                </div>
                <div className="education-block">
                  <p className="mono-label">CERTIFICATIONS</p>
                  <ul>{certifications.map(cert => <li key={cert}>{cert}</li>)}</ul>
                </div>
              </aside>
            </div>
          </section>

          <section className="paper-section builds-section" id="builds">
            <SectionHeading number="02" label="BUILDS" title="Work in progress." note="Selected software, infrastructure tools and client discovery work. Repository links distinguish deployed services, prototypes and planning studies." />
            <BuildsList />
          </section>

          </div>

          <section className="paper-section ideas-section" id="ideas">
            <SectionHeading number="03" label="IDEAS" title="Curiosity has infrastructure." note="Areas I keep exploring, testing and learning about." />
            <div className="interest-list">{interests.map((interest, index) => <div key={interest}><span>0{index + 1}</span><h3>{interest}</h3><i>↗</i></div>)}</div>
          </section>

          <section className="paper-section now-section" id="now">
            <SectionHeading number="04" label="NOW" title="In the making." note="A live status should reflect real work, not an invented update." />
            <div className="now-note"><span className="now-stamp">STATUS / TO BE UPDATED</span><p>Current projects, learning focus and a genuine last-updated date will be added when confirmed.</p></div>
          </section>

          <footer className="paper-footer">
            <div><span className="mono-label">OPERATOR</span><strong>PARTHIV BINISH</strong></div>
            <span className="footer-line" />
            <span className="mono-label">END OF FIELD NOTES / 2026</span>
          </footer>
        </div>
      </section>

      <section className="contact-bridge" id="contact">
        <div className="contact-cable" aria-hidden="true" />
        <p className="eyebrow"><span>05</span> — CONTACT / PLACEHOLDER</p>
        <h2>Have a good<br /><em>signal?</em></h2>
        <p>For professional opportunities, collaboration and project conversations, reach me by email or through LinkedIn and GitHub.</p>
        <div className="contact-links">
          {contactLinks.map(link => <a key={link.label} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
        </div>
        <span className="contact-port">PORT 05 / CONNECTED</span>
      </section>
    </main>
  );
}
