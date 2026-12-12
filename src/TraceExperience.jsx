import React, { useEffect, useMemo, useRef, useState } from 'react';
import { builds, experience, skills, education, certifications, skillItems, contactLinks } from './content.js';
import './TraceExperience.css';

export function getMeta(path = '/') {
  const p = String(path).split('?')[0];
  const title = p.includes('projects') ? 'Projects' : p.includes('experience') ? 'Experience' : p.includes('contact') ? 'Contact' : 'Trace';
  return [title + ' — Parthiv Binish', 'A network-inspired portfolio of Parthiv Binish: software projects, professional experience and network operations.'];
}

const roles = {
  Recruiter: [
    ['Current role', 'Programmer · Network Operations'],
    ['Organisation', 'Tata Consultancy Services'],
    ['Education', education.degree],
    ['Certification', certifications.join(', ')]
  ],
  Client: [
    ['Websites', 'Design and build'],
    ['Web applications', 'Frontend and backend'],
    ['APIs', 'Plan and integrate'],
    ['Discovery', 'Workflow and requirements planning']
  ],
  Developer: [
    ['Frontend', 'React, JavaScript, HTML, CSS'],
    ['Backend', 'Python, FastAPI, Node.js'],
    ['Data', 'PostgreSQL, Supabase, MySQL'],
    ['Operations', 'Monitoring and incident workflows']
  ]
};

function NetworkField() {
  const canvas = useRef(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, height = 0, frame = 0;
    let nodes = [];
    const resize = () => {
      const box = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = box.width; height = box.height;
      el.width = Math.round(width * dpr); el.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = Array.from({ length: width < 650 ? 34 : 66 }, () => ({
        x: Math.random() * width, y: Math.random() * height,
        vx: (Math.random() - .5) * .24, vy: (Math.random() - .5) * .24
      }));
      draw();
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach((n, i) => {
        if (!reduce) { n.x = (n.x + n.vx + width) % width; n.y = (n.y + n.vy + height) % height; }
        ctx.fillStyle = '#b7a9ff'; ctx.fillRect(n.x - 1.5, n.y - 1.5, 3, 3);
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j], d = Math.hypot(n.x - b.x, n.y - b.y);
          if (d < 112) {
            ctx.strokeStyle = '#9d91ec'; ctx.globalAlpha = (1 - d / 112) * .34;
            ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      });
      ctx.globalAlpha = 1;
      if (!reduce) frame = requestAnimationFrame(draw);
    };
    resize();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas className="trace-network" ref={canvas} aria-hidden="true" />;
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  return <article className={'trace-project-card tone-' + (index % 2)}>
    <div className="trace-project-orbit" aria-hidden="true" />
    <div className="trace-project-meta"><span>HOP {project.number}</span><span>{project.status}</span></div>
    <small>{project.kind}</small>
    <h3>{project.title}</h3>
    <p>{project.summary}</p>
    <div className="trace-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
    <button className="trace-text-button" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>{expanded ? 'Close details −' : 'Explore project +'}</button>
    {expanded && <div className="trace-project-details">
      <p>{project.description}</p>
      {project.purpose && <p><b>Purpose:</b> {project.purpose}</p>}
      <h4>Documented scope</h4><ul>{project.features.map(x => <li key={x}>{x}</li>)}</ul>
      <h4>Project notes</h4><ul>{project.notes.map(x => <li key={x}>{x}</li>)}</ul>
    </div>}
    <div className="trace-project-links">{project.links.map(link => <a key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
  </article>;
}

export default function TraceExperience() {
  const [audience, setAudience] = useState('Recruiter');
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [progress, setProgress] = useState(0);
  const projectRail = useRef(null);
  const allSkills = useMemo(() => [...skills.operations, ...skills.engineering], []);
  const skillMatches = selectedSkill ? skillItems.find(x => x.name === selectedSkill) : null;

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  const scrollProjects = direction => {
    if (projectRail.current) projectRail.current.scrollBy({ left: direction * projectRail.current.clientWidth * .82, behavior: 'smooth' });
  };

  return <main className="trace-site">
    <div className="trace-rail" aria-hidden="true"><span style={{ height: progress + '%' }} /><i style={{ top: progress + '%' }} /></div>
    <header className="trace-hero">
      <NetworkField />
      <div className="trace-topline"><a href="#top" className="trace-mark">PB<span>.</span></a><span>PERSONAL TRACE / 2026</span><a href="#contact">CONNECT ↗</a></div>
      <div className="trace-hero-content" id="top">
        <p className="trace-eyebrow"><i /> ROUTE FOUND · INDIA</p>
        <h1><span>Parthiv</span><span>Binish<span className="trace-period">.</span></span></h1>
        <div className="trace-hero-bottom"><p>I build software, and I help keep networks running.</p><a href="#intro">SCROLL TO TRACE <span>↓</span></a></div>
      </div>
      <div className="trace-coordinate">17° 29' N&nbsp; / &nbsp;78° 24' E</div>
    </header>

    <div className="trace-marquee" aria-hidden="true"><div>BUILD IT · RUN IT · TRACE IT · BUILD IT · RUN IT · TRACE IT · </div></div>

    <section className="trace-section trace-intro" id="intro">
      <div className="trace-section-label"><span>01 / SIGNAL</span><span>ABOUT THE OPERATOR</span></div>
      <p className="trace-intro-copy">Programmer at <em>Tata Consultancy Services</em>, working in network operations. Outside that role, I build web and desktop projects — connecting reliable infrastructure with useful applications.</p>
      <div className="trace-intro-foot"><span>NETWORK OPERATIONS</span><span>SOFTWARE DEVELOPMENT</span><span>APPLICATION ENGINEERING</span></div>
    </section>

    <section className="trace-section trace-numbers">
      <div className="trace-section-label"><span>02 / METRICS</span><span>THE ROUTE IN NUMBERS</span></div>
      <div className="trace-number-grid">
        <div><strong>{builds.length}</strong><span>PROJECTS &amp; STUDIES</span></div>
        <div><strong>{experience.length}</strong><span>PROFESSIONAL ROLES</span></div>
        <div><strong>{allSkills.length}</strong><span>TOOLS &amp; CAPABILITIES</span></div>
      </div>
    </section>

    <section className="trace-section trace-experience">
      <div className="trace-section-label"><span>03 / ROUTE HISTORY</span><span>PROFESSIONAL EXPERIENCE</span></div>
      <h2>Three hops.<br/><i>One direction.</i></h2>
      <div className="trace-hop-list">
        {experience.map((item, index) => <article className="trace-hop" key={item.role + item.organisation}>
          <div className="trace-hop-index"><span>0{index + 1}</span><i /></div>
          <div className="trace-hop-content"><small>{item.period}</small><h3>{item.role}</h3><h4>{item.organisation}</h4><p>{item.detail}</p><div className="trace-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
        </article>)}
      </div>
      <div className="trace-education"><small>ACADEMIC ROUTE</small><h3>{education.degree}</h3><p>{education.institution}</p><p>{education.university} · {education.period}</p><span>{certifications.join(' · ')}</span></div>
    </section>

    <section className="trace-projects-section" id="projects">
      <div className="trace-section-label"><span>04 / BUILDS</span><span>SELECTED WORK &amp; CASE STUDIES</span></div>
      <div className="trace-project-heading"><h2>Things in<br/><i>motion.</i></h2><div><p>Projects, experiments and discovery studies — with status and scope kept honest.</p><div className="trace-arrows"><button onClick={() => scrollProjects(-1)} aria-label="Previous projects">←</button><button onClick={() => scrollProjects(1)} aria-label="Next projects">→</button></div></div></div>
      <div className="trace-project-rail" ref={projectRail}>{builds.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
      <p className="trace-swipe-hint">DRAG OR SWIPE TO EXPLORE <span>↔</span></p>
    </section>

    <section className="trace-section trace-toolkit">
      <div className="trace-section-label"><span>05 / TOOLKIT</span><span>TECHNOLOGIES &amp; SYSTEMS</span></div>
      <h2>Pick a tool.<br/><i>Trace its use.</i></h2>
      <p className="trace-section-lead">Select a capability to see its documented project association.</p>
      <div className="trace-skill-groups">
        <div><small>OPERATIONS</small><div className="trace-skill-list">{skills.operations.map(name => <button key={name} className={selectedSkill === name ? 'active' : ''} onClick={() => setSelectedSkill(name)}>{name}</button>)}</div></div>
        <div><small>ENGINEERING</small><div className="trace-skill-list">{skills.engineering.map(name => <button key={name} className={selectedSkill === name ? 'active' : ''} onClick={() => setSelectedSkill(name)}>{name}</button>)}</div></div>
      </div>
      <div className="trace-skill-result" aria-live="polite"><span>SELECTED TOOL</span><strong>{selectedSkill || 'Choose a capability'}</strong><p>{selectedSkill ? (skillMatches?.usedIn?.length ? 'Associated with: ' + skillMatches.usedIn.join(', ') : 'Listed in the portfolio toolkit; no project association is currently recorded in the content data.') : 'The toolkit is drawn from the existing portfolio data.'}</p></div>
    </section>

    <section className="trace-section trace-contact" id="contact">
      <div className="trace-section-label"><span>06 / DESTINATION</span><span>TRACE COMPLETE</span></div>
      <h2>Who’s<br/><i>looking?</i></h2>
      <div className="trace-audience-tabs" role="group" aria-label="Choose a portfolio summary">{Object.keys(roles).map(name => <button key={name} className={audience === name ? 'active' : ''} onClick={() => setAudience(name)} aria-pressed={audience === name}>{name}</button>)}</div>
      <div className="trace-report"><div className="trace-report-head"><div><small>TRACE REPORT / PB-001</small><h3>Parthiv Binish</h3></div><span>● COMPLETE</span></div>{roles[audience].map(([label, value]) => <div className="trace-report-row" key={label}><span>{label}</span><b>{value}</b></div>)}<div className="trace-report-foot">SUMMARY FOR: {audience.toUpperCase()}</div></div>
      <div className="trace-contact-links">{contactLinks.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}</div>
      <footer className="trace-footer"><span>PARTHIV BINISH · PERSONAL PORTFOLIO</span><a href="#top">BACK TO SOURCE ↑</a><span>END OF TRACE / 2026</span></footer>
    </section>
  </main>;
}
