import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CheckCircle2, ChevronRight, Download, ExternalLink, Menu, Moon, Search, Sun, X, Home, FolderKanban, Layers, Mail } from 'lucide-react';
import { builds, catalog, contactLinks, education, experience, skillItems, skills, certifications, knowledge } from './content.js';

const NAV = [
  { id: 'home', label: 'Home', path: '/' },
  { id: 'experience', label: 'Experience', path: '/experience' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'skills', label: 'Skills & Tools', path: '/skills' },
  { id: 'services', label: 'Services I Offer', path: '/services' },
  { id: 'knowledge', label: 'Knowledge', path: '/knowledge' },
  { id: 'contact', label: 'Contact', path: '/contact' }
];

const cleanPath = value => {
  const path = String(value || '/').split('?')[0].replace(/\/+$/, '');
  return path || '/';
};

function routeFor(path) {
  const clean = cleanPath(path);
  if (clean.startsWith('/projects/')) return { page: 'project', slug: clean.slice('/projects/'.length) };
  if (clean.startsWith('/services/')) return { page: 'service', slug: clean.slice('/services/'.length) };
  if (clean === '/now') return { page: 'now', slug: null };
  const found = NAV.find(item => item.path === clean);
  if (clean === '/resume') return { page: 'resume', slug: null };
  if (clean === '/404') return { page: 'notFound', slug: null };
  return { page: found?.id || 'notFound', slug: null };
}

function Status({ value }) {
  return <span className={'status status-' + String(value || 'Study').toLowerCase().replaceAll(' ', '-')}><i />{value || 'Status not specified'}</span>;
}

function SectionHeading({ eyebrow, title, description, action }) {
  return <div className="section-title"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}

function ProjectCard({ project, onOpen }) {
  return <article className="catalog-card project-card">
    <div className="catalog-card-top"><span className="record-number">BLD-{project.id.slice(-4)}</span><Status value={project.status}/></div>
    <h2>{project.title}</h2>
    <p>{project.summary}</p>
    <div className="project-tags">{project.stack.slice(0, 5).map(tag => <span key={tag}>{tag}</span>)}</div>
    <div className="catalog-card-bottom"><span>{project.kind}</span><button onClick={() => onOpen(project.slug)}>View project <ArrowUpRight size={14}/></button></div>
  </article>;
}

function HomePage({ onNavigate, audience }) {
  const technologyCount = skillItems.length;
  const featuredBuilds = [...builds].sort((a, b) => Number(b.audienceEmphasis.includes(audience)) - Number(a.audienceEmphasis.includes(audience)));
  return <div className="page">
    <div className="welcome-strip">
      <div><div className="eyebrow">PARTHIV BINISH / PORTFOLIO</div><h1>Hi, I'm Parthiv.</h1><p>I build it, and I know how to keep it running. I work across network operations and software development, connecting reliable infrastructure with useful applications.</p>
        <div className="home-actions"><button className="primary-button" onClick={() => onNavigate('/projects')}>View projects <ArrowRight size={15}/></button><button className="outline-button" onClick={() => onNavigate('/resume')}>Download résumé <Download size={14}/></button><button className="outline-button" onClick={() => onNavigate('/contact')}>Contact me</button></div>
      </div>
      <div className="welcome-note">NETWORK OPERATIONS · SOFTWARE DEVELOPMENT</div>
    </div>
    <div className="metric-grid">
      <div className="metric-card"><span className="metric-top">SELECTED PROJECTS</span><strong>{String(builds.length).padStart(2, '0')}</strong><small>Applications and case studies</small></div>
      <div className="metric-card"><span className="metric-top">SKILLS & TOOLS</span><strong>{String(technologyCount).padStart(2, '0')}</strong><small>Across operations and engineering</small></div>
      <div className="metric-card"><span className="metric-top">EXPERIENCE ENTRIES</span><strong>{String(experience.length).padStart(2, '0')}</strong><small>Roles and professional experience</small></div>
    </div>
    <div className="dashboard-grid">
      <section className="panel recent-panel">
        <div className="panel-heading"><div><div className="eyebrow">SELECTED WORK</div><h2>Projects</h2></div><button className="text-link" onClick={() => onNavigate('/projects')}>View all <ArrowRight size={14}/></button></div>
        <div className="truth-project-list">{featuredBuilds.slice(0, 3).map(project => <button className="truth-project-row" key={project.id} onClick={() => onNavigate('/projects/' + project.slug)}><span><b>{project.title}</b><small>{project.summary}</small></span><Status value={project.status}/><ChevronRight size={15}/></button>)}</div>
      </section>
      <section className="panel task-panel">
        <div className="panel-heading"><div><div className="eyebrow">CURRENT ROLE</div><h2>{experience[0].role}</h2></div><BriefcaseBusiness size={17}/></div>
        <div className="truth-role"><b>{experience[0].organisation}</b><span>{experience[0].period}</span><p>{experience[0].detail}</p><button className="text-link" onClick={() => onNavigate('/experience')}>Explore experience <ArrowRight size={14}/></button></div>
      </section>
    </div>
    <div className="portal-footer"><span>NETWORK OPERATIONS · SOFTWARE DEVELOPMENT</span><span>Independent personal portfolio</span></div>
  </div>;
}

function ProjectsPage({ onOpen, audience }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [stackFilter, setStackFilter] = useState('All');
  const [sort, setSort] = useState('relevant');
  const statuses = ['All', ...new Set(builds.map(project => project.status))];
  const stacks = ['All', ...new Set(builds.flatMap(project => project.stack))].sort();
  const rows = builds.filter(project => (filter === 'All' || project.status === filter) && (stackFilter === 'All' || project.stack.includes(stackFilter)) && (project.title + ' ' + project.summary + ' ' + project.stack.join(' ')).toLowerCase().includes(query.toLowerCase())).sort((a,b) => sort === 'name' ? a.title.localeCompare(b.title) : sort === 'status' ? a.status.localeCompare(b.status) : Number(b.audienceEmphasis.includes(audience)) - Number(a.audienceEmphasis.includes(audience)));
  return <div className="page">
    <SectionHeading eyebrow="PORTFOLIO / SELECTED WORK" title="Projects" description="Applications, prototypes and case studies. Each entry distinguishes implemented work from research and proposed design."/>
    <div className="list-toolbar"><div className="toolbar-search"><Search size={15}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search projects and technologies..."/></div><div className="toolbar-filters"><select aria-label="Filter by status" value={filter} onChange={e => setFilter(e.target.value)}>{statuses.map(status => <option key={status}>{status}</option>)}</select><select aria-label="Filter by technology" value={stackFilter} onChange={e => setStackFilter(e.target.value)}>{stacks.map(stack => <option key={stack}>{stack}</option>)}</select><select aria-label="Sort projects" value={sort} onChange={e => setSort(e.target.value)}><option value="relevant">Recommended</option><option value="name">Name A–Z</option><option value="status">Status</option></select></div><span className="result-count">{rows.length} projects</span></div>
    <div className="catalog-grid">{rows.map(project => <ProjectCard key={project.id} project={project} onOpen={onOpen}/>)}</div>
    {!rows.length && <div className="panel empty-state">No projects match that search.</div>}
  </div>;
}

function ProjectPage({ project, onBack }) {
  if (!project) return <div className="page"><button className="back-link" onClick={onBack}><ArrowLeft size={14}/> Back to projects</button><SectionHeading eyebrow="PROJECT NOT FOUND" title="This project isn't available" description="Return to the project list to explore the published work."/></div>;
  return <div className="page">
    <button className="back-link" onClick={onBack}><ArrowLeft size={14}/> All projects</button>
    <div className="record-titlebar"><div><div className="eyebrow">{project.kind}</div><h1>{project.title}</h1><div className="record-title-meta"><Status value={project.status}/><span className="record-number">{project.id}</span></div></div><div className="record-actions">{project.links.map(link => <a className="outline-button" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label} <ExternalLink size={13}/></a>)}</div></div>
    <div className="detail-layout">
      <div className="panel detail-panel">
        <div className="detail-panel-title"><h2>Overview</h2><span className="readonly-label">PROJECT NOTES</span></div>
        <p className="project-long-description">{project.description}</p>
        {project.purpose && <section className="project-section"><h3>Purpose</h3><p>{project.purpose}</p></section>}
        <section className="project-section"><h3>Features and scope</h3><ul>{project.features.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section className="project-section"><h3>Project notes</h3><ul>{project.notes.map(item => <li key={item}>{item}</li>)}</ul></section>
      </div>
      <aside className="detail-aside">
        <div className="panel"><h3>Technologies & methods</h3><div className="project-tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
          {project.proposedStack?.length > 0 && <><h3 className="proposed-heading">Proposed technology direction</h3><div className="project-tags">{project.proposedStack.map(item => <span key={item}>{item}</span>)}</div></>}
        </div>
        <div className="panel"><h3>Project record</h3><div className="aside-meta"><span>Type</span><b>{project.kind}</b><span>Status</span><b>{project.status}</b><span>Dates</span><b>Not specified</b></div></div>
      </aside>
    </div>
  </div>;
}

function ExperiencePage() {
  return <div className="page"><SectionHeading eyebrow="BACKGROUND / EXPERIENCE" title="Experience" description="Professional roles and education, using the details currently published in the portfolio."/>
    <div className="experience-list">{experience.map((item, index) => <article className="panel experience-card" key={item.role + item.organisation}><div className="experience-index">0{index + 1}</div><div><div className="eyebrow">{item.period}</div><h2>{item.role}</h2><h3>{item.organisation}</h3><p>{item.detail}</p><div className="project-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
    <section className="panel education-panel"><div className="eyebrow">EDUCATION</div><h2>{education.degree}</h2><p>{education.institution}</p><span>{education.university} · {education.period}</span><div className="cert-line"><CheckCircle2 size={15}/>{certifications[0]}</div></section>
  </div>;
}

function SkillsPage() {
  return <div className="page"><SectionHeading eyebrow="CAPABILITIES / TOOLKIT" title="Skills & Tools" description="Technologies and platforms listed in the portfolio, grouped by area."/>
    <div className="skills-layout">
      <section className="panel skills-panel"><div className="panel-heading"><div><div className="eyebrow">OPERATIONS</div><h2>Monitoring & infrastructure</h2></div></div><div className="project-tags">{skills.operations.map(item => <span key={item}>{item}</span>)}</div></section>
      <section className="panel skills-panel"><div className="panel-heading"><div><div className="eyebrow">ENGINEERING</div><h2>Development & platforms</h2></div></div><div className="project-tags">{skills.engineering.map(item => <span key={item}>{item}</span>)}</div></section>
    </div>
  </div>;
}

function ServicesPage({ onOpen }) {
  return <div className="page"><SectionHeading eyebrow="WHAT I CAN HELP WITH" title="Services I Offer" description="Areas of development work I am open to discussing. Scope and deliverables are agreed before work begins."/>
    <div className="catalog-grid">{catalog.map(item => <article className="catalog-card" key={item.id}><div className="catalog-card-top"><span className="record-number">{item.id}</span></div><h2>{item.title}</h2><p>{item.description}</p><div className="catalog-card-bottom"><span>PROJECT SCOPE BY AGREEMENT</span><button onClick={() => onOpen(item.slug)}>Explore service <ArrowUpRight size={14}/></button></div></article>)}</div>
  </div>;
}

function ServicePage({ service, onContact }) {
  if (!service) return <div className="page"><SectionHeading eyebrow="SERVICE NOT FOUND" title="This service isn't available" description="Return to the services page to explore available work."/><button className="outline-button" onClick={() => onContact(false)}>Contact</button></div>;
  return <div className="page"><button className="back-link" onClick={() => onContact(false)}><ArrowLeft size={14}/> Services</button><div className="record-titlebar"><div><div className="eyebrow">SERVICE / {service.id}</div><h1>{service.title}</h1><p>{service.description}</p></div><button className="primary-button" onClick={() => onContact(true)}>Discuss a project <ArrowRight size={14}/></button></div><div className="detail-layout"><section className="panel detail-panel"><div className="detail-panel-title"><h2>How we can work together</h2><span className="readonly-label">SCOPE BY AGREEMENT</span></div><p className="project-long-description">We can start with your goals, audience, current setup and constraints, then agree on a practical scope before implementation begins.</p><section className="project-section"><h3>Typical conversation</h3><ul><li>What you need the website or application to achieve</li><li>Existing systems, content, APIs or data that need to be considered</li><li>Required functionality, accessibility and responsive behaviour</li><li>Deployment, handover and next steps</li></ul></section></section><aside className="detail-aside"><div className="panel"><h3>Engagement notes</h3><div className="aside-meta"><span>Service</span><b>{service.title}</b><span>Pricing</span><b>Discussed after scope</b><span>Delivery timeline</span><b>Agreed per project</b></div></div></aside></div></div>;
}

function NowPage() {
  return <div className="page"><SectionHeading eyebrow="CURRENT FOCUS / NOW" title="Now" description="A short snapshot of current priorities will appear here when there is an update ready to share."/><div className="panel empty-state"><h2>Nothing published yet</h2><p>No current-focus update has been published.</p></div></div>;
}

function KnowledgePage() {
  return <div className="page"><SectionHeading eyebrow="NOTES / KNOWLEDGE" title="Knowledge" description="Articles and technical notes will appear here when they are ready to publish."/>
    <div className="panel empty-state"><BookOpen size={24}/><h2>{knowledge.length ? 'Published notes' : 'Nothing published yet'}</h2><p>There are no public knowledge articles at the moment.</p></div>
  </div>;
}


function ResumePage() {
  const printResume = () => window.print();
  return <div className="page resume-page">
    <div className="resume-actions"><div><div className="eyebrow">DOCUMENT / ATS-FRIENDLY</div><h1>Résumé</h1><p>Print or save this document as PDF. Contact details are limited to public profile links.</p></div><button className="primary-button" onClick={printResume}><Download size={14}/> Download / Save as PDF</button></div>
    <article className="resume-sheet">
      <header className="resume-header"><h1>Parthiv Binish</h1><p>Programmer · Network Operations</p><div className="resume-contact"><a href="https://github.com/Parthiv-Binish">github.com/Parthiv-Binish</a><a href="https://www.linkedin.com/in/parthiv-binish/">linkedin.com/in/parthiv-binish</a></div></header>
      <section className="resume-section"><h2>Professional Summary</h2><p>Technology professional working in network operations at Tata Consultancy Services. Experienced in monitoring network and data-center environments, reviewing alerts and incident reports, coordinating with site teams and vendors, and supporting incident resolution. Also builds web applications and backend services, with interests in networking, infrastructure, automation and software development.</p></section>
      <section className="resume-section"><h2>Experience</h2>{experience.map(item => <div className="resume-entry" key={item.role + item.organisation}><div className="resume-entry-head"><h3>{item.role}</h3><span>{item.period}</span></div><b>{item.organisation}</b><p>{item.detail}</p></div>)}</section>
      <section className="resume-section"><h2>Selected Projects</h2>{builds.map(item => <div className="resume-entry" key={item.id}><div className="resume-entry-head"><h3>{item.title}</h3><span>{item.status}</span></div><p>{item.summary}</p><small>{item.stack.join(' · ')}</small></div>)}</section>
      <section className="resume-section"><h2>Skills & Tools</h2><p><b>Network & Operations:</b> {skills.operations.join(', ')}</p><p><b>Software & Platforms:</b> {skills.engineering.join(', ')}</p></section>
      <section className="resume-section"><h2>Education & Certification</h2><div className="resume-entry"><h3>{education.degree}</h3><b>{education.institution}</b><p>{education.university} · {education.period}</p></div><div className="resume-entry"><h3>{certifications[0]}</h3></div></section>
    </article>
  </div>;
}

function ContactPage() {
  const submitDiscussion = event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const project = String(data.get('project') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const message = String(data.get('message') || '').trim();
    const subject = `Project discussion: ${project || 'New enquiry'}`;
    const body = ['Hello Parthiv,', '', 'I would like to discuss a project.', `Name: ${name}`, `Email: ${email}`, `Project type: ${project || 'Not specified'}`, `Budget: ${budget || 'Not specified'}`, '', 'Project details:', message].join('\n');
    window.location.href = `mailto:parthivbinish2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return <div className="page"><SectionHeading eyebrow="GET IN TOUCH" title="Contact" description="Tell me a little about what you are planning. Your email app will open with the enquiry ready to send."/>
    <div className="contact-layout">
      <form className="panel discussion-form" onSubmit={submitDiscussion}>
        <div className="discussion-form-heading"><div><div className="eyebrow">PROJECT ENQUIRY</div><h2>Let's discuss your idea</h2></div><Mail size={19}/></div>
        <div className="discussion-fields">
          <label>Your name<input name="name" autoComplete="name" placeholder="Name" required maxLength="100"/></label>
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength="160"/></label>
          <label>Project type<select name="project" defaultValue=""><option value="">Choose a project type</option><option>Website development</option><option>Full-stack application</option><option>API development</option><option>UI / UX improvement</option><option>Other / not sure yet</option></select></label>
          <label>Budget range <span className="optional-label">OPTIONAL</span><select name="budget" defaultValue=""><option value="">Prefer to discuss</option><option>Under ₹10,000</option><option>₹10,000–₹30,000</option><option>₹30,000–₹75,000</option><option>₹75,000+</option></select></label>
          <label className="discussion-message">Tell me about the project<textarea name="message" rows="5" placeholder="What are you looking to build? Any goals, features or timelines?" required maxLength="4000"/></label>
        </div>
        <button className="primary-button discussion-submit" type="submit">Prepare email <ArrowUpRight size={15}/></button>
        <p className="form-disclaimer">This form does not send data to a server. It opens your email app with the details pre-filled; you review and send it yourself.</p>
      </form>
      <aside className="contact-aside"><div className="panel contact-email-card"><div className="eyebrow">DIRECT EMAIL</div><a href="mailto:parthivbinish2004@gmail.com">parthivbinish2004@gmail.com <ArrowUpRight size={13}/></a><p>Prefer email? You can reach me directly.</p></div>
        <div className="contact-links">{contactLinks.map(link => <a className="panel contact-link-card" key={link.href} href={link.href} target="_blank" rel="noreferrer"><span><ExternalLink size={20}/></span><div><b>{link.label === 'GITHUB' ? 'GitHub' : 'LinkedIn'}</b><small>{link.href.replace('https://', '')}</small></div><ArrowUpRight size={16}/></a>)}</div>
      </aside>
    </div>
  </div>;
}


class ErrorBoundary extends React.Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <div className="page"><div className="panel empty-state"><div className="eyebrow">SOMETHING WENT WRONG</div><h2>This page couldn't be displayed.</h2><p>Try reloading the page or return to the home page.</p><button className="primary-button" onClick={() => window.location.assign('/')}>Return home</button></div></div> : this.props.children; }
}

function NotFoundPage({ onHome }) {
  return <div className="page"><div className="panel empty-state not-found-state"><div className="eyebrow">ERROR / 404</div><h2>We couldn't find that page.</h2><p>The link may be outdated, or the page may have moved.</p><button className="primary-button" onClick={onHome}>Return home <ArrowRight size={14}/></button></div></div>;
}

function IntroSplash({ onSkip }) {
  return <div className="intro-splash" role="status" aria-live="polite">
    <div className="intro-splash-inner">
      <span className="intro-splash-mark">p.</span>
      <div className="intro-splash-wordmark">PARTHIV <span>/ PORTFOLIO</span></div>
      <div className="intro-splash-track"><span/></div>
      <div className="intro-splash-caption">LOADING PORTFOLIO</div>
    </div>
    <button className="intro-splash-skip" onClick={onSkip}>Skip intro <span>↗</span></button>
  </div>;
}

function SearchOverlay({ onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const all = useMemo(() => [
    ...builds.map(item => ({ title: item.title, detail: item.summary, path: '/projects/' + item.slug })),
    ...experience.map(item => ({ title: item.role + ' · ' + item.organisation, detail: item.period, path: '/experience' })),
    ...skillItems.map(item => ({ title: item.name, detail: item.group, path: '/skills' })),
    ...catalog.map(item => ({ title: item.title, detail: 'Service offering', path: '/services/' + item.slug }))
  ], []);
  const results = all.filter(item => (item.title + ' ' + item.detail).toLowerCase().includes(query.toLowerCase())).slice(0, 10);
  return <div className="search-overlay" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><section className="search-box" role="dialog" aria-modal="true" aria-label="Search portfolio">
    <div className="search-box-input"><Search size={18}/><input autoFocus value={query} onChange={event => setQuery(event.target.value)} placeholder="Search projects, experience and skills..."/><kbd>ESC</kbd><button onClick={onClose} aria-label="Close search"><X size={17}/></button></div>
    <div className="search-box-results">{results.map((item, index) => <button key={item.path + item.title + index} onClick={() => { onNavigate(item.path); onClose(); }}><span><b>{item.title}</b><small>{item.detail}</small></span><ArrowUpRight size={15}/></button>)}{query && !results.length && <p>No matching results.</p>}{!query && <p>Search across the portfolio.</p>}</div>
    <div className="search-box-foot"><span><kbd>↵</kbd> Open result</span><span><kbd>ESC</kbd> Close</span></div>
  </section></div>;
}

export function getMeta(pathname = '/') {
  const path = cleanPath(pathname);
  const project = path.startsWith('/projects/') ? builds.find(item => item.slug === path.slice('/projects/'.length)) : null;
  if (project) return [project.title + ' | Parthiv Binish', project.summary];
  const service = path.startsWith('/services/') ? catalog.find(item => item.slug === path.slice('/services/'.length)) : null;
  if (service) return [service.title + ' | Parthiv Binish', service.description];
  const metadata = {
    '/': ['Parthiv Binish | Portfolio', 'Programmer in Network Operations, building software and exploring infrastructure, automation and application development.'],
    '/experience': ['Experience | Parthiv Binish', 'Professional experience, education and training.'],
    '/projects': ['Projects | Parthiv Binish', 'Selected applications, prototypes and case studies by Parthiv Binish.'],
    '/skills': ['Skills & Tools | Parthiv Binish', 'Network operations, monitoring, infrastructure and software development skills.'],
    '/services': ['Services I Offer | Parthiv Binish', 'Website, full-stack and API development services.'],
    '/now': ['Now | Parthiv Binish', 'A current snapshot of Parthiv Binish’s focus and priorities.'],
    '/knowledge': ['Knowledge | Parthiv Binish', 'Technical notes and knowledge articles by Parthiv Binish.'],
    '/resume': ['Résumé | Parthiv Binish', 'ATS-friendly résumé for Parthiv Binish.'],
    '/contact': ['Contact | Parthiv Binish', 'Public professional profiles and contact links for Parthiv Binish.']
  };
  if (path === '/404') return ['Page not found | Parthiv Binish', 'The requested page could not be found.'];
  return metadata[path] || ['Page not found | Parthiv Binish', 'The requested page could not be found.'];
}

export default function App({ initialPath = '/' }) {
  const [path, setPath] = useState(cleanPath(initialPath));
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState('light');
  const [audience, setAudience] = useState('recruiter');
  const [splashVisible, setSplashVisible] = useState(false);
  const [routeLoading, setRouteLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const route = routeFor(path);
  const activeProject = route.page === 'project' ? builds.find(item => item.slug === route.slug) : null;
  const current = NAV.find(item => item.id === route.page) || ({ service: { label: 'Services' }, now: { label: 'Now' }, resume: { label: 'Résumé' }, project: { label: 'Projects' } }[route.page] || NAV[0]);

  const navigate = nextPath => {
    const next = cleanPath(nextPath);
    setPath(next);
    setMobileOpen(false);
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== next) window.history.pushState({}, '', next);
      window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  useEffect(() => {
    if (cleanPath(initialPath) !== '/' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.sessionStorage.getItem('parthiv-splash-seen')) return;
    window.sessionStorage.setItem('parthiv-splash-seen', '1');
    setSplashVisible(true);
    const timer = window.setTimeout(() => setSplashVisible(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    let savedAudience = null;
    let savedTheme = null;
    try {
      savedAudience = window.localStorage.getItem('parthiv-audience');
      savedTheme = window.localStorage.getItem('parthiv-theme');
    } catch {}
    if (['recruiter', 'client', 'developer'].includes(savedAudience)) setAudience(savedAudience);
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme === 'dark' || savedTheme === 'light' ? savedTheme : (prefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  const changeAudience = value => { setAudience(value); try { window.localStorage.setItem('parthiv-audience', value); } catch {} };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    try { window.localStorage.setItem('parthiv-theme', nextTheme); } catch {}
  };

  useEffect(() => {
    setRouteLoading(true);
    const timer = window.setTimeout(() => setRouteLoading(false), 220);
    return () => window.clearTimeout(timer);
  }, [path]);

  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    updateOnline();
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => { window.removeEventListener('online', updateOnline); window.removeEventListener('offline', updateOnline); };
  }, []);

  useEffect(() => {
    const handleKey = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') setSearchOpen(false);
    };
    const handlePop = () => setPath(cleanPath(window.location.pathname));
    window.addEventListener('keydown', handleKey);
    window.addEventListener('popstate', handlePop);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('popstate', handlePop);
    };
  }, []);

  let content;
  if (route.page === 'experience') content = <ExperiencePage/>;
  else if (route.page === 'projects') content = <ProjectsPage audience={audience} onOpen={slug => navigate('/projects/' + slug)}/>;
  else if (route.page === 'project') content = <ProjectPage project={activeProject} onBack={() => navigate('/projects')}/>;
  else if (route.page === 'skills') content = <SkillsPage/>;
  else if (route.page === 'services') content = <ServicesPage onOpen={slug => navigate('/services/' + slug)}/>;
  else if (route.page === 'service') content = <ServicePage service={catalog.find(item => item.slug === route.slug)} onContact={go => navigate(go ? '/contact' : '/services')}/>;
  else if (route.page === 'knowledge') content = <KnowledgePage/>;
  else if (route.page === 'now') content = <NowPage/>;
  else if (route.page === 'resume') content = <ResumePage/>;
  else if (route.page === 'contact') content = <ContactPage/>;
  else if (route.page === 'notFound') content = <NotFoundPage onHome={() => navigate('/')}/>;
  else content = <HomePage audience={audience} onNavigate={navigate}/>;

  return <div className="portal-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    { !isOnline && <div className="offline-banner" role="status">You're offline. Some external links may not be available.</div> }
    {routeLoading && <div className="route-loading" role="status" aria-label="Loading page"><span/></div>}
    <header className="topbar">
      <button className="mobile-menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
      <a className="brand-mark" href="/" onClick={event => { event.preventDefault(); navigate('/'); }}><span className="brand-symbol">p.</span><span className="brand-name">PARTHIV<span> / PORTFOLIO</span></span></a>
      <div className="topbar-center"><button className="global-search" aria-label="Search portfolio" onClick={() => setSearchOpen(true)}><Search size={16}/><span>Search portfolio...</span><kbd>⌘ K</kbd></button></div>
      <div className="topbar-actions"><label className="audience-switch"><span>View as</span><select aria-label="View portfolio as" value={audience} onChange={event => changeAudience(event.target.value)}><option value="recruiter">Recruiter</option><option value="client">Client</option><option value="developer">Developer</option></select></label><button className="theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>{theme === 'dark' ? <Sun size={16}/> : <Moon size={16}/>}</button><button className="outline-button" onClick={() => navigate('/contact')}>Contact</button></div>
    </header>
    <div className="app-body">
      <div className={'sidebar-backdrop ' + (mobileOpen ? 'show' : '')} onClick={() => setMobileOpen(false)}/>
      <aside className={'sidebar ' + (mobileOpen ? 'mobile-open' : '')}>
        <div className="sidebar-head"><span>PORTFOLIO NAVIGATION</span><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={16}/></button></div>
        <label className="audience-switch-sidebar"><span>View portfolio as</span><select aria-label="View portfolio as" value={audience} onChange={event => changeAudience(event.target.value)}><option value="recruiter">Recruiter</option><option value="client">Client</option><option value="developer">Developer</option></select></label>
        <nav aria-label="Primary navigation">{NAV.map(item => <button key={item.id} aria-current={route.page === item.id || (route.page === 'project' && item.id === 'projects') ? 'page' : undefined} className={'nav-item ' + (route.page === item.id || (route.page === 'project' && item.id === 'projects') ? 'active' : '')} onClick={() => navigate(item.path)}>{item.label}</button>)}</nav>
        <div className="sidebar-bottom"><div className="sidebar-presence">PERSONAL PORTFOLIO</div><div className="sidebar-version">PARTHIV.APP</div></div>
      </aside>
      <main className="main-area" id="main-content" tabIndex={-1}>
        <div className="breadcrumb"><span>Parthiv</span><ChevronRight size={13}/><b>{route.page === 'project' ? activeProject?.title || 'Project' : current.label}</b></div>
        <ErrorBoundary key={path}>{content}</ErrorBoundary>
      </main>
    </div>
    <nav className="mobile-tabbar" aria-label="Mobile navigation">
      {[
        {id:'home',label:'Home',path:'/',Icon:Home},
        {id:'experience',label:'Experience',path:'/experience',Icon:BriefcaseBusiness},
        {id:'projects',label:'Projects',path:'/projects',Icon:FolderKanban},
        {id:'services',label:'Services',path:'/services',Icon:Layers},
        {id:'contact',label:'Contact',path:'/contact',Icon:Mail}
      ].map(item => <button key={item.id} className={(route.page === item.id || (route.page === 'project' && item.id === 'projects') || (route.page === 'service' && item.id === 'services') ? 'active' : '')} aria-current={route.page === item.id ? 'page' : undefined} onClick={() => navigate(item.path)}><item.Icon size={18}/><span>{item.label}</span></button>)}
    </nav>
    {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} onNavigate={navigate}/>}
    {splashVisible && <IntroSplash onSkip={() => setSplashVisible(false)}/>}
    <footer className="global-footer"><span>PARTHIV / PORTFOLIO</span><span>Independent personal portfolio. Not affiliated with ServiceNow.</span><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12}/></a></footer>
  </div>;
}
