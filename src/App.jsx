import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness,
  Check, ChevronDown, ChevronRight, Circle, Clock3, Cloud, Code2, Command,
  Database, ExternalLink, FileDown, FolderKanban, GraduationCap, Grid2X2,
  Home, Layers3, Mail, Menu, Moon, Monitor, Network, PanelLeftClose,
  PanelLeftOpen, Search, SearchX, Server, SlidersHorizontal, Sun, Wrench, X
} from 'lucide-react';
import {
  builds, catalog, changes, certifications, contactLinks, education,
  experience, interests, knowledge, now, projects, skillItems, skills
} from './content.js';

const NAV = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Service Catalog', href: '/catalog', icon: Grid2X2 },
  { label: 'Builds', href: '/builds', icon: FolderKanban },
  { label: 'Changes', href: '/changes', icon: Activity },
  { label: 'Knowledge', href: '/knowledge', icon: BookOpen },
  { label: 'Skills', href: '/skills', icon: Wrench },
  { label: 'Now', href: '/now', icon: Clock3 },
  { label: 'Contact', href: '/contact', icon: Mail }
];
const AUDIENCES = ['Recruiter', 'Client', 'Developer'];
const META = {
  '/': ['The Workbench — Parthiv Binish', 'A service portal for Parthiv Binish: programmer, infrastructure support engineer and full-stack software builder.'],
  '/catalog': ['Service Catalog — The Workbench', 'Website development, full-stack development and API development services.'],
  '/builds': ['Builds — The Workbench', 'A record of software projects and case studies by Parthiv Binish.'],
  '/changes': ['Changes — The Workbench', 'Professional experience, training and education records.'],
  '/knowledge': ['Knowledge — The Workbench', 'Notes and articles from the Workbench knowledge base.'],
  '/skills': ['Configuration Items — The Workbench', 'Tools and technologies grouped by practice area, with related work.'],
  '/now': ['Now — The Workbench', 'Current focus and recently updated information.'],
  '/contact': ['Contact — The Workbench', 'Start a project or contact Parthiv Binish.'],
  '/search': ['Search — The Workbench', 'Search builds, changes, services, skills and knowledge.']
};

function normalizePath(value) {
  const path = (value || '/').split('?')[0].split('#')[0];
  if (path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}
export function getMeta(path) {
  const clean = normalizePath(path);
  if (META[clean]) return META[clean];
  if (clean.startsWith('/builds/')) {
    const item = builds.find(entry => entry.slug === clean.split('/')[2]);
    return item ? [item.title + ' — Build Record', item.summary] : ['Record not found — The Workbench', 'The requested build record could not be found.'];
  }
  if (clean.startsWith('/changes/')) {
    const item = changes.find(entry => entry.slug === clean.split('/')[2]);
    return item ? [item.title + ' — Change Record', item.summary] : ['Record not found — The Workbench', 'The requested change record could not be found.'];
  }
  if (clean.startsWith('/knowledge/')) {
    const item = knowledge.find(entry => entry.slug === clean.split('/')[2]);
    return item ? [item.title + ' — Knowledge', item.summary] : ['Article not found — The Workbench', 'The requested knowledge article could not be found.'];
  }
  return ['Page not found — The Workbench', 'The requested page could not be found.'];
}
function internalPath(path) {
  return typeof path === 'string' && path.startsWith('/') && !path.startsWith('//');
}
function fuzzyMatch(query, value) {
  const q = query.toLowerCase().trim();
  const text = String(value || '').toLowerCase();
  if (!q) return true;
  if (text.includes(q)) return true;
  const terms = q.split(/\s+/).filter(Boolean);
  if (terms.every(term => text.includes(term))) return true;
  const words = text.split(/[^a-z0-9]+/).filter(Boolean);
  return terms.every(term => words.some(word => {
    let index = 0;
    for (const char of word) {
      if (char === term[index]) index += 1;
      if (index === term.length) return true;
    }
    return false;
  }));
}
function makeSearchResults(query) {
  const records = [
    ...builds.map(item => ({ type: 'Builds', title: item.title, summary: item.summary, href: '/builds/' + item.slug, id: item.id, tags: item.stack })),
    ...changes.map(item => ({ type: 'Changes', title: item.title, summary: item.summary, href: '/changes/' + item.slug, id: item.id, tags: [item.organisation, item.type] })),
    ...catalog.map(item => ({ type: 'Services', title: item.title, summary: item.description, href: '/contact?service=' + item.slug, id: item.id, tags: ['service', 'request'] })),
    ...skillItems.map(item => ({ type: 'Skills', title: item.name, summary: item.group, href: '/skills', id: item.group, tags: [item.group] })),
    ...knowledge.map(item => ({ type: 'Knowledge', title: item.title, summary: item.summary, href: '/knowledge/' + item.slug, id: 'ARTICLE', tags: [] }))
  ];
  return records.filter(item => fuzzyMatch(query, [item.title, item.summary, item.id, ...(item.tags || [])].join(' ')));
}
function usePersistentState(key, fallback) {
  const [value, setValue] = useState(fallback);
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(key);
      if (stored !== null) setValue(stored);
    } catch { /* Storage is optional. */ }
  }, [key]);
  const setPersisted = useCallback(next => {
    setValue(previous => {
      const resolved = typeof next === 'function' ? next(previous) : next;
      try { window.localStorage.setItem(key, resolved); } catch { /* Storage is optional. */ }
      return resolved;
    });
  }, [key]);
  return [value, setPersisted];
}
function IconButton({ label, onClick, children, className = '', title }) {
  return <button type="button" className={'icon-button ' + className} aria-label={label} title={title || label} onClick={onClick}>{children}</button>;
}
function InternalLink({ href, navigate, children, className = '', onClick, ...props }) {
  const handleClick = event => {
    if (onClick) onClick(event);
    if (event.defaultPrevented) return;
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0 && internalPath(href)) {
      event.preventDefault();
      navigate(href);
    }
  };
  return <a href={href} className={className} onClick={handleClick} {...props}>{children}</a>;
}
function StatusChip({ status }) {
  if (!status) return <span className="status-chip status-unknown"><Circle size={10} /> Status unspecified</span>;
  return <span className={'status-chip status-' + status.toLowerCase().replaceAll(' ', '-')}>
    {status === 'In progress' ? <Activity size={11} /> : status === 'Study' ? <BookOpen size={11} /> : <Circle size={10} />}
    {status}
  </span>;
}
function PageHeader({ eyebrow, title, description, action }) {
  return <div className="page-header">
    <div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="page-description">{description}</p>}</div>
    {action && <div className="page-header-action">{action}</div>}
  </div>;
}
function EmptyState({ icon: Icon = SearchX, title, children }) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={22} /></span><h3>{title}</h3><p>{children}</p></div>;
}
function SectionLabel({ children, aside }) {
  return <div className="section-label"><span>{children}</span>{aside && <span className="section-label-aside">{aside}</span>}</div>;
}
function RecordRow({ item, href, navigate, type, meta }) {
  return <InternalLink href={href} navigate={navigate} className="record-row">
    <div className="record-row-id">{item.id}</div>
    <div className="record-row-main"><strong>{item.title}</strong><span>{item.summary}</span><small>{meta}</small></div>
    <div className="record-row-side">{type && <span className="record-type">{type}</span>}<ChevronRight size={16} /></div>
  </InternalLink>;
}
function downloadResume() {
  const text = [
    'PARTHIV BINISH',
    'Programmer · Infrastructure Support Engineer (Network Operations)',
    'Hyderabad, India · From Idukki, Kerala',
    '',
    'POSITIONING',
    'I build it, and I know how to keep it running.',
    '',
    'EXPERIENCE',
    ...experience.flatMap(item => [item.role + ' — ' + item.organisation, item.period, item.detail, '']),
    'EDUCATION',
    education.degree,
    education.institution,
    education.period + ' · ' + education.university,
    '',
    'CERTIFICATION',
    ...certifications,
    '',
    'SKILLS',
    'Operations: ' + skills.operations.join(', '),
    'Engineering: ' + skills.engineering.join(', '),
    '',
    'SELECTED BUILDS',
    ...builds.flatMap(item => [item.id + ' · ' + item.title, item.summary, 'Stack: ' + item.stack.join(', '), item.links[0]?.url || '', '']),
    'LINKS',
    ...contactLinks.map(item => item.label + ': ' + item.href)
  ].join('\n');
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Parthiv-Binish-Resume.txt';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function openEmailDraft(subject, body) {
  const address = String.fromCharCode(112,97,114,116,104,105,118,98,105,110,105,115,104,50,48,48,52,64,103,109,97,105,108,46,99,111,109);
  window.location.href = 'mailto:' + address + '?subject=' + encodeURIComponent(subject || 'Hello Parthiv') + '&body=' + encodeURIComponent(body || '');
}

function SearchResults({ query, navigate, compact = false, onChoose }) {
  const results = useMemo(() => makeSearchResults(query), [query]);
  const groups = ['Builds', 'Changes', 'Services', 'Skills', 'Knowledge']
    .map(type => ({ type, items: results.filter(item => item.type === type) }))
    .filter(group => group.items.length);
  if (!query.trim()) return <EmptyState icon={Search} title="Start with a search">Search builds, experience, services, skills and knowledge.</EmptyState>;
  if (!groups.length) return <EmptyState title="No matching records">Try a different term or browse the service catalog.</EmptyState>;
  return <div className={'search-results ' + (compact ? 'search-results-compact' : '')}>
    {groups.map(group => <section className="search-group" key={group.type}>
      <SectionLabel aside={String(group.items.length).padStart(2, '0')}>{group.type}</SectionLabel>
      {group.items.map(item => <InternalLink key={item.href + item.title} href={item.href} navigate={navigate} className="search-result" onClick={onChoose}>
        <span className="search-result-id">{item.id}</span><span className="search-result-copy"><strong>{item.title}</strong><small>{item.summary}</small></span><ArrowUpRight size={15} />
      </InternalLink>)}
    </section>)}
  </div>;
}

function SearchDialog({ open, onClose, navigate }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocus = useRef(null);
  const results = useMemo(() => makeSearchResults(query), [query]);
  useEffect(() => {
    if (!open) return;
    previousFocus.current = document.activeElement;
    inputRef.current?.focus();
    const handleKey = event => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key === 'Tab' && dialogRef.current) {
        const items = [...dialogRef.current.querySelectorAll('input,button,a[href]')].filter(node => !node.disabled);
        if (!items.length) return;
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('keydown', handleKey);
      previousFocus.current?.focus?.();
    };
  }, [open, onClose]);
  useEffect(() => setActive(0), [query]);
  if (!open) return null;
  const choose = () => {
    if (!results[active]) return;
    navigate(results[active].href);
    onClose();
  };
  return <div className="dialog-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="search-dialog" role="dialog" aria-modal="true" aria-label="Search the Workbench" ref={dialogRef}>
      <div className="dialog-searchline"><Search size={19} /><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search the Workbench..." aria-label="Search records" onKeyDown={event => {
        if (event.key === 'ArrowDown') { event.preventDefault(); setActive(value => Math.min(results.length - 1, value + 1)); }
        if (event.key === 'ArrowUp') { event.preventDefault(); setActive(value => Math.max(0, value - 1)); }
        if (event.key === 'Enter') { event.preventDefault(); choose(); }
      }} /><kbd>ESC</kbd><IconButton label="Close search" onClick={onClose}><X size={18} /></IconButton></div>
      <div className="dialog-results">
        {query.trim() ? results.length ? results.map((item, index) => <InternalLink key={item.href + item.title} href={item.href} navigate={navigate} className={'dialog-result ' + (active === index ? 'is-active' : '')} onClick={onClose}>
          <span className="dialog-result-type">{item.type}</span><span><strong>{item.title}</strong><small>{item.summary}</small></span><ArrowUpRight size={15} />
        </InternalLink>) : <EmptyState title="No results found">Try a different search term.</EmptyState> : <div className="search-hints"><span>QUICK ACCESS</span><p>Try “VALO”, “Network”, “Website” or “TCS”.</p></div>}
      </div>
      <div className="dialog-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Open record</span><span><kbd>ESC</kbd> Close</span></div>
    </section>
  </div>;
}

function HomePage({ navigate, audience, setAudience, onSearch, theme }) {
  const experienceRows = experience.map((item, index) => ({ ...item, index }));
  const emphasis = audience.toLowerCase();
  const order = emphasis === 'client' ? ['catalog', 'builds', 'profile'] : emphasis === 'developer' ? ['builds', 'skills', 'profile'] : ['profile', 'experience', 'education', 'skills'];
  return <div className={'home-page audience-home-' + emphasis}>
    <section className="home-search-block">
      <p className="eyebrow">THE WORKBENCH / PERSONAL SERVICE PORTAL</p>
      <h1>How can I help you?</h1>
      <button className="home-search" type="button" onClick={onSearch}><Search size={20} /><span>Search projects, experience, services, skills...</span><kbd>⌘ K</kbd></button>
      <div className="quick-links">
        <InternalLink href="/builds" navigate={navigate} className="quick-tile"><FolderKanban size={18} /><span>View work</span><ArrowUpRight size={15} /></InternalLink>
        <button type="button" className="quick-tile" onClick={downloadResume}><FileDown size={18} /><span>Download résumé</span><ArrowDownRightFallback /></button>
        <InternalLink href="/contact?service=website-development" navigate={navigate} className="quick-tile"><Wrench size={18} /><span>Start a project</span><ArrowUpRight size={15} /></InternalLink>
        <InternalLink href="/contact" navigate={navigate} className="quick-tile"><Mail size={18} /><span>Contact</span><ArrowUpRight size={15} /></InternalLink>
      </div>
    </section>
    <div className="home-grid">
      <div className="home-main-column">
        {order.map(key => {
          if (key === 'profile') return <section className="home-panel welcome-panel" key={key}>
            <SectionLabel>WELCOME / PROFILE</SectionLabel>
            <div className="welcome-copy"><div><p className="eyebrow">PARTHIV BINISH</p><h2>Programmer &amp; Infrastructure Support Engineer</h2></div><p>I build it, and I know how to keep it running.</p></div>
            <div className="welcome-meta"><span><Monitor size={14} /> Hyderabad, India</span><span>From Idukki, Kerala</span><span><BriefcaseBusiness size={14} /> Network Operations · TCS</span></div>
          </section>;
          if (key === 'experience') return <section className="home-panel" key={key}>
            <SectionLabel aside={<InternalLink href="/changes" navigate={navigate}>All changes <ArrowUpRight size={12} /></InternalLink>}>EXPERIENCE / RELEASE HISTORY</SectionLabel>
            {experienceRows.map(item => {
              const change = changes[item.index];
              return <InternalLink className="mini-record" key={item.role} href={'/changes/' + change.slug} navigate={navigate}><span className="mini-date">{item.period}</span><div><strong>{item.role}</strong><small>{item.organisation}</small></div><ChevronRight size={14} /></InternalLink>;
            })}
          </section>;
          if (key === 'catalog') return <section className="home-panel" key={key}>
            <SectionLabel aside={<InternalLink href="/catalog" navigate={navigate}>All services <ArrowUpRight size={12} /></InternalLink>}>SERVICE CATALOG</SectionLabel>
            {catalog.map(item => <InternalLink className="mini-record" key={item.id} href="/catalog" navigate={navigate}><span className="mini-date">{item.id}</span><div><strong>{item.title}</strong><small>{item.description}</small></div><ChevronRight size={14} /></InternalLink>)}
          </section>;
          if (key === 'builds') return <section className="home-panel" key={key}>
            <SectionLabel aside={<InternalLink href="/builds" navigate={navigate}>All builds <ArrowUpRight size={12} /></InternalLink>}>SELECTED BUILDS</SectionLabel>
            {builds.slice(0, 3).map(item => <RecordRow key={item.id} item={item} href={'/builds/' + item.slug} navigate={navigate} type={item.id} meta={item.stack.join(' · ')} />)}
          </section>;
          if (key === 'education') return <section className="home-panel" key={key}>
            <SectionLabel aside={<InternalLink href="/changes" navigate={navigate}>Education &amp; training <ArrowUpRight size={12} /></InternalLink>}>EDUCATION / CERTIFICATION</SectionLabel>
            <InternalLink className="mini-record" href="/changes/bachelor-of-computer-applications" navigate={navigate}><span className="mini-date">2022 — 2025</span><div><strong>{education.degree}</strong><small>{education.institution}</small></div><ChevronRight size={14} /></InternalLink>
            <InternalLink className="mini-record" href="/changes/cyber-security-analytics-certification" navigate={navigate}><span className="mini-date">CERTIFICATION</span><div><strong>{certifications[0]}</strong><small>Certification</small></div><ChevronRight size={14} /></InternalLink>
          </section>;
          if (key === 'skills') return <section className="home-panel" key={key}>
            <SectionLabel aside={<InternalLink href="/skills" navigate={navigate}>All skills <ArrowUpRight size={12} /></InternalLink>}>CONFIGURATION ITEMS</SectionLabel>
            <div className="home-skill-preview">{['Monitoring', 'Network', 'Backend', 'Frontend', 'Databases', 'Cloud / Deploy'].map(group => <InternalLink key={group} href="/skills" navigate={navigate}>{group}<ChevronRight size={13} /></InternalLink>)}</div>
          </section>;
          return null;
        })}
      </div>
      <aside className="home-side-column">
        <section className="home-panel audience-panel"><SectionLabel>READING AS</SectionLabel><label className="sr-only" htmlFor="audience-home">Choose audience</label><select id="audience-home" value={audience} onChange={event => setAudience(event.target.value)}>{AUDIENCES.map(item => <option key={item}>{item}</option>)}</select><p>{audience === 'Recruiter' ? 'Experience, skills and education are prioritised.' : audience === 'Client' ? 'Services and selected builds are prioritised.' : 'Stacks, repositories and technical work are prioritised.'}</p></section>
        <section className="home-panel"><SectionLabel>RECENTLY UPDATED</SectionLabel><EmptyState icon={Clock3} title="No recent updates">No dated records are available yet.</EmptyState></section>
        <section className="home-panel quick-facts"><SectionLabel>AT A GLANCE</SectionLabel><div><strong>05</strong><span>Build records</span></div><div><strong>03</strong><span>Experience and training records</span></div><div><strong>{skillItems.length}</strong><span>Configuration items</span></div></section>
        <section className="home-panel audience-context"><SectionLabel>POSITIONING</SectionLabel><p>Software development with an operations mindset: build the thing, understand the system, and care about how it runs.</p><InternalLink href="/contact" navigate={navigate} className="text-link">Start a conversation <ArrowUpRight size={14} /></InternalLink></section>
      </aside>
    </div>
  </div>;
}
function ArrowDownRightFallback() {
  return <ArrowUpRight size={15} className="rotate-arrow" />;
}

function CatalogPage({ navigate }) {
  return <><PageHeader eyebrow="SERVICE CATALOG / SRV" title="Services" description="A small catalog of the work I am open to taking on. Scope is discussed and agreed before work begins." />
    <div className="catalog-grid">{catalog.map((item, index) => <article className="catalog-card" key={item.id}>
      <div className="catalog-card-top"><span>{item.id}</span><span>0{index + 1} / 03</span></div><div className="catalog-icon">{index === 0 ? <Monitor size={21} /> : index === 1 ? <Layers3 size={21} /> : <Code2 size={21} />}</div>
      <h2>{item.title}</h2><p>{item.description}</p><div className="catalog-card-foot"><span>REQUEST / DISCUSS SCOPE</span><InternalLink href={'/contact?service=' + item.slug} navigate={navigate} className="action-link">Request this <ArrowUpRight size={15} /></InternalLink></div>
    </article>)}</div>
  </>;
}
function BuildsPage({ navigate }) {
  return <><PageHeader eyebrow="BUILDS / BLD" title="Build records" description="Projects and case studies from the existing portfolio, retained in their original order." />
    <div className="list-toolbar"><span>{builds.length} RECORDS</span><span>PROJECTS / CASE STUDIES</span></div>
    <div className="record-list">{builds.map(item => <RecordRow key={item.id} item={item} href={'/builds/' + item.slug} navigate={navigate} type={<StatusChip status={item.status} />} meta={item.stack.join(' · ')} />)}</div>
  </>;
}
function ChangesPage({ navigate }) {
  return <><PageHeader eyebrow="CHANGES / CHG" title="Experience history" description="Roles, training and education recorded as professional change entries — separate from personal builds." />
    <div className="list-toolbar"><span>{changes.length} RECORDS</span><span>ROLES / TRAINING / EDUCATION</span></div>
    <div className="record-list">{changes.map(item => <RecordRow key={item.id} item={item} href={'/changes/' + item.slug} navigate={navigate} type={item.type} meta={item.organisation + (item.period ? ' · ' + item.period : '')} />)}</div>
  </>;
}
function KnowledgePage({ navigate }) {
  return <><PageHeader eyebrow="KNOWLEDGE / KB" title="Knowledge base" description="Notes and learning records. Only published articles will appear here." />
    {knowledge.length ? <div className="record-list">{knowledge.map(item => <RecordRow key={item.slug} item={{id:'KB',title:item.title,summary:item.summary}} href={'/knowledge/' + item.slug} navigate={navigate} type="ARTICLE" meta={item.updated} />)}</div> : <EmptyState icon={BookOpen} title="No articles published yet">Knowledge articles will appear here when published.</EmptyState>}
  </>;
}
const GROUP_ICONS = { Monitoring: Activity, Network, Backend: Server, Frontend: Code2, Databases: Database, 'Cloud / Deploy': Cloud };
function SkillsPage({ navigate }) {
  const groups = ['Monitoring', 'Network', 'Backend', 'Frontend', 'Databases', 'Cloud / Deploy'];
  return <><PageHeader eyebrow="CONFIGURATION ITEMS / CI" title="Skills & tools" description="Tools and technologies grouped by practice area. A used-in relationship appears only where the current build stack confirms it." />
    <div className="skill-groups">{groups.map(group => {
      const Icon = GROUP_ICONS[group] || Wrench;
      const items = skillItems.filter(item => item.group === group);
      return <section className="skill-group-panel" key={group}><div className="skill-group-heading"><Icon size={18} /><div><h2>{group}</h2><span>{String(items.length).padStart(2, '0')} CONFIGURATION ITEMS</span></div></div>
        <div className="skill-config-list">{items.map(item => <article className="skill-config" key={item.name}><div><strong>{item.name}</strong><span>CONFIGURATION ITEM</span></div><div className="used-in"><small>USED IN</small>{item.usedIn.length ? item.usedIn.map(id => { const build = builds.find(entry => entry.id === id); return <InternalLink key={id} href={'/builds/' + build.slug} navigate={navigate}>{id} · {build.title}</InternalLink>; }) : <span className="not-linked">No linked build</span>}</div></article>)}</div>
      </section>;
    })}</div>
  </>;
}
function NowPage() {
  return <><PageHeader eyebrow="NOW / CURRENT FOCUS" title="What I'm working on" description="A snapshot of current focus and recent learning." />
    <div className="now-record"><div className="now-record-meta"><span>LAST UPDATED</span><strong>{now.updated || 'NOT UPDATED'}</strong></div><EmptyState icon={Clock3} title="No current update published">A current focus update will appear here when available.</EmptyState></div>
  </>;
}
function ContactPage({ path, navigate }) {
  const serviceSlug = new URLSearchParams(path.split('?')[1] || '').get('service') || '';
  const initialService = catalog.find(item => item.slug === serviceSlug);
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [notice, setNotice] = useState('');
  useEffect(() => { setService(initialService?.slug || ''); }, [serviceSlug]);
  const submit = event => {
    event.preventDefault();
    const chosen = catalog.find(item => item.slug === service);
    const subject = chosen ? 'Project enquiry: ' + chosen.title : 'Contact from The Workbench';
    const body = ['Name: ' + name, 'Reply email: ' + email, 'Service: ' + (chosen?.title || 'Not specified'), '', message].join('\n');
    setNotice('Your default email application should open with the message prepared. It is not sent by this website.');
    openEmailDraft(subject, body);
  };
  return <><PageHeader eyebrow="CONTACT / REQUEST" title="Start a conversation" description="Share a little context. The form opens your email application with the details prepared; this site does not store or transmit the message." />
    <div className="contact-layout"><form className="contact-form" onSubmit={submit}>
      <div className="form-heading"><span>NEW REQUEST</span><span>DIRECT CONTACT / 01</span></div>
      <label>Your name<input required value={name} onChange={event => setName(event.target.value)} placeholder="Name" autoComplete="name" /></label>
      <label>Your email<input required type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" /></label>
      <label>What would you like to discuss?<select value={service} onChange={event => setService(event.target.value)}><option value="">General enquiry</option>{catalog.map(item => <option key={item.slug} value={item.slug}>{item.title}</option>)}</select></label>
      <label>Project or message<textarea required rows="6" value={message} onChange={event => setMessage(event.target.value)} placeholder="A few details about what you have in mind..." /></label>
      <button className="primary-button" type="submit">Prepare email <ArrowUpRight size={16} /></button>
      {notice && <p className="form-notice" role="status">{notice}</p>}
    </form><aside className="contact-aside"><SectionLabel>DIRECT CHANNELS</SectionLabel><p>Prefer a direct route? Find me on these professional profiles.</p>{contactLinks.map(item => <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="direct-link">{item.label}<ExternalLink size={14} /></a>)}<div className="contact-note"><Mail size={17} /><p>Email is prepared in your local mail app so your message stays under your control.</p></div></aside></div>
  </>;
}

function RecordSidebar({ relatedBuilds = [], relatedSkills = [], navigate }) {
  return <aside className="record-sidebar"><section><SectionLabel>RELATED ITEMS</SectionLabel>{relatedBuilds.length ? relatedBuilds.map(item => <InternalLink key={item.id} href={'/builds/' + item.slug} navigate={navigate} className="related-link"><span>{item.id}</span><strong>{item.title}</strong><ChevronRight size={13} /></InternalLink>) : <p className="sidebar-empty">No related records.</p>}</section><section><SectionLabel>CONFIGURATION ITEMS USED</SectionLabel>{relatedSkills.length ? relatedSkills.map(item => <div className="related-skill" key={item.name}><span>{item.group}</span><strong>{item.name}</strong></div>) : <p className="sidebar-empty">No configuration items linked.</p>}</section></aside>;
}
function RecordTabs({ active, setActive }) {
  const tabs = ['Overview', 'Postmortem', 'Activity', 'Links'];
  return <div className="record-tabs" role="tablist" aria-label="Record sections">{tabs.map(item => <button key={item} id={'record-tab-' + item.toLowerCase()} type="button" role="tab" aria-controls="record-panel" aria-selected={active === item} tabIndex={active === item ? 0 : -1} className={active === item ? 'is-active' : ''} onClick={() => setActive(item)} onKeyDown={event => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const current = tabs.indexOf(item);
    const next = (current + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    setActive(tabs[next]);
    document.getElementById('record-tab-' + tabs[next].toLowerCase())?.focus();
  }}>{item}</button>)}</div>;
}
function BuildDetail({ slug, navigate }) {
  const item = builds.find(entry => entry.slug === slug);
  const [tab, setTab] = useState('Overview');
  if (!item) return <NotFound navigate={navigate} />;
  const relatedSkills = skillItems.filter(skill => skill.usedIn.includes(item.id));
  const relatedBuilds = builds.filter(entry => entry.id !== item.id && entry.stack.some(tool => item.stack.includes(tool)));
  return <div className="record-detail"><InternalLink href="/builds" navigate={navigate} className="back-link"><ArrowLeft size={14} /> All builds</InternalLink>
    <div className="record-detail-header"><div><span className="record-id">{item.id}</span><h1>{item.title}</h1><p>{item.kind}</p></div><div className="record-header-status"><StatusChip status={item.status} /><span>OWNER / PARTHIV BINISH</span></div></div>
    <div className="record-facts"><div><small>STATUS</small><StatusChip status={item.status} /></div><div><small>OWNER</small><strong>Parthiv Binish</strong></div><div><small>STACK</small><strong>{item.stack.join(' · ')}</strong></div><div><small>DATES</small><strong>Not recorded</strong></div></div>
    <div className="record-detail-grid"><div className="record-main"><RecordTabs active={tab} setActive={setTab} />
      {tab === 'Overview' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>OVERVIEW</SectionLabel><p className="record-summary">{item.summary}</p><SectionLabel>TECHNOLOGY STACK</SectionLabel><div className="stack-tags">{item.stack.map(tool => <span key={tool}>{tool}</span>)}</div><SectionLabel>PROJECT LINKS</SectionLabel>{item.links.map(link => <a key={link.url} className="external-record-link" href={link.url} target="_blank" rel="noreferrer">{link.label}<ExternalLink size={14} /></a>)}</section>}
      {tab === 'Postmortem' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>POSTMORTEM / LEARNING RECORD</SectionLabel>{Object.values(item.postmortem).some(Boolean) ? [['Problem',item.postmortem.problem],['Challenge',item.postmortem.challenge],['Change',item.postmortem.change],['Outcome',item.postmortem.outcome]].filter(([,value]) => value).map(([label,value]) => <div className="postmortem-row" key={label}><strong>{label}</strong><p>{value}</p></div>) : <EmptyState icon={BookOpen} title="No postmortem published">No postmortem is available for this build.</EmptyState>}</section>}
      {tab === 'Activity' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>ACTIVITY / TIMELINE</SectionLabel><EmptyState icon={Clock3} title="No dated milestones">No dated activity is recorded for this build.</EmptyState></section>}
      {tab === 'Links' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>LINKED RESOURCES</SectionLabel>{item.links.map(link => <a className="external-record-link" key={link.url} href={link.url} target="_blank" rel="noreferrer">{link.label}<ExternalLink size={14} /></a>)}</section>}
    </div><RecordSidebar relatedBuilds={relatedBuilds} relatedSkills={relatedSkills} navigate={navigate} /></div>
  </div>;
}
function ChangeDetail({ slug, navigate }) {
  const item = changes.find(entry => entry.slug === slug);
  const [tab, setTab] = useState('Overview');
  if (!item) return <NotFound navigate={navigate} />;
  return <div className="record-detail"><InternalLink href="/changes" navigate={navigate} className="back-link"><ArrowLeft size={14} /> All changes</InternalLink>
    <div className="record-detail-header"><div><span className="record-id">{item.id}</span><h1>{item.title}</h1><p>{item.organisation}</p></div><div className="record-header-status"><span className="record-type">{item.type}</span><span>OWNER / PARTHIV BINISH</span></div></div>
    <div className="record-facts"><div><small>TYPE</small><strong>{item.type}</strong></div><div><small>ORGANISATION</small><strong>{item.organisation}</strong></div><div><small>PERIOD</small><strong>{item.period || 'Not recorded'}</strong></div><div><small>OWNER</small><strong>Parthiv Binish</strong></div></div>
    <div className="record-detail-grid"><div className="record-main"><RecordTabs active={tab} setActive={setTab} />
      {tab === 'Overview' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>RELEASE NOTES / OVERVIEW</SectionLabel><p className="record-summary">{item.summary}</p><SectionLabel>SHIPPED</SectionLabel><EmptyState icon={Layers3} title="No shipped items listed">No release items are published for this record.</EmptyState><SectionLabel>LEARNED</SectionLabel><EmptyState icon={BookOpen} title="No learning notes listed">No learning notes are published for this record.</EmptyState></section>}
      {tab === 'Postmortem' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>POSTMORTEM</SectionLabel><EmptyState title="Not applicable yet">Postmortems are reserved for build records.</EmptyState></section>}
      {tab === 'Activity' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>ACTIVITY / TIMELINE</SectionLabel><EmptyState icon={Clock3} title="No dated milestones">No dated activity is recorded for this entry.</EmptyState></section>}
      {tab === 'Links' && <section className="record-tab-panel" id="record-panel" role="tabpanel" aria-labelledby={'record-tab-' + tab.toLowerCase()}><SectionLabel>RELATED LINKS</SectionLabel><EmptyState title="No related links">No external links are published for this record.</EmptyState></section>}
    </div><RecordSidebar navigate={navigate} /></div>
  </div>;
}
function KnowledgeDetail({ slug, navigate }) {
  const item = knowledge.find(entry => entry.slug === slug);
  if (!item) return <NotFound navigate={navigate} />;
  return <><InternalLink href="/knowledge" navigate={navigate} className="back-link"><ArrowLeft size={14} /> Knowledge base</InternalLink><PageHeader eyebrow="KNOWLEDGE ARTICLE" title={item.title} description={item.summary} /><article className="knowledge-body">{item.body}</article></>;
}
function SearchPage({ path, navigate }) {
  const query = new URLSearchParams(path.split('?')[1] || '').get('q') || '';
  const [value, setValue] = useState('');
  useEffect(() => setValue(query), [query]);
  return <><PageHeader eyebrow="SEARCH / RESULTS" title="Search records" description="Search across builds, changes, services, skills and knowledge." /><form className="search-page-form" onSubmit={event => { event.preventDefault(); navigate('/search?q=' + encodeURIComponent(value)); }}><Search size={18} /><input autoFocus aria-label="Search records" value={value} onChange={event => setValue(event.target.value)} placeholder="What are you looking for?" /><button type="submit">Search</button></form><SearchResults query={query} navigate={navigate} /></>;
}
function NotFound({ navigate }) {
  return <div className="not-found"><span className="record-id">ERROR / 404</span><h1>This record isn't here.</h1><p>The address may have changed, or the record may not exist.</p><InternalLink href="/" navigate={navigate} className="primary-button">Return home <ArrowRight size={15} /></InternalLink></div>;
}
function MobileMore({ open, onClose, navigate }) {
  if (!open) return null;
  return <div className="mobile-more-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><nav className="mobile-more" role="dialog" aria-modal="true" aria-label="More sections"><div className="mobile-more-heading"><strong>THE WORKBENCH</strong><IconButton label="Close navigation" onClick={onClose}><X size={18} /></IconButton></div>{NAV.map(item => { const Icon = item.icon; return <InternalLink key={item.href} href={item.href} navigate={navigate} onClick={onClose}><Icon size={17} />{item.label}<ChevronRight size={14} /></InternalLink>; })}</nav></div>;
}

export default function App({ initialPath = '/' }) {
  const [path, setPath] = useState(() => initialPath || (typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/'));
  const [audience, setAudience] = usePersistentState('workbench-audience', 'Recruiter');
  const [theme, setTheme] = usePersistentState('workbench-theme', 'system');
  const [collapsed, setCollapsed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMore, setMobileMore] = useState(false);
  const navigate = useCallback(to => {
    if (typeof window === 'undefined') return;
    window.history.pushState({}, '', to);
    setPath(window.location.pathname + window.location.search);
    setMobileMore(false);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  useEffect(() => {
    const pop = () => setPath(window.location.pathname + window.location.search);
    window.addEventListener('popstate', pop);
    return () => window.removeEventListener('popstate', pop);
  }, []);
  useEffect(() => {
    const key = event => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true); }
      if (event.key === 'Escape') setMobileMore(false);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    if (theme === 'system') delete document.documentElement.dataset.theme;
    else document.documentElement.dataset.theme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (themeMeta) themeMeta.setAttribute('content', dark ? '#15130F' : '#EFEAE0');
  }, [theme]);
  useEffect(() => {
    const [title, description] = getMeta(path);
    document.title = title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', 'https://parthiv.app' + normalizePath(path));
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', description);
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    const twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (twitterDescription) twitterDescription.setAttribute('content', description);
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', 'https://parthiv.app' + normalizePath(path));
  }, [path]);
  const cleanPath = normalizePath(path);
  const isBuildDetail = cleanPath.startsWith('/builds/');
  const isChangeDetail = cleanPath.startsWith('/changes/');
  const isKnowledgeDetail = cleanPath.startsWith('/knowledge/');
  const meta = getMeta(path);
  const navActive = isBuildDetail ? '/builds' : isChangeDetail ? '/changes' : isKnowledgeDetail ? '/knowledge' : cleanPath;
  const isHome = cleanPath === '/';
  const page = (() => {
    if (isHome) return <HomePage navigate={navigate} audience={audience} setAudience={setAudience} onSearch={() => setSearchOpen(true)} theme={theme} />;
    if (cleanPath === '/catalog') return <CatalogPage navigate={navigate} />;
    if (cleanPath === '/builds') return <BuildsPage navigate={navigate} />;
    if (isBuildDetail) return <BuildDetail slug={cleanPath.split('/')[2]} navigate={navigate} />;
    if (cleanPath === '/changes') return <ChangesPage navigate={navigate} />;
    if (isChangeDetail) return <ChangeDetail slug={cleanPath.split('/')[2]} navigate={navigate} />;
    if (cleanPath === '/knowledge') return <KnowledgePage navigate={navigate} />;
    if (isKnowledgeDetail) return <KnowledgeDetail slug={cleanPath.split('/')[2]} navigate={navigate} />;
    if (cleanPath === '/skills') return <SkillsPage navigate={navigate} />;
    if (cleanPath === '/now') return <NowPage />;
    if (cleanPath === '/contact') return <ContactPage path={path} navigate={navigate} />;
    if (cleanPath === '/search') return <SearchPage path={path} navigate={navigate} />;
    return <NotFound navigate={navigate} />;
  })();
  const themeIsDark = theme === 'dark';
  return <div className={'app-shell ' + (collapsed ? 'sidebar-collapsed' : '') + (isHome ? ' is-home' : '')}>
    <a className="skip-link" href="#main-content">Skip to content</a>
    <header className="topbar">
      <div className="topbar-brand"><IconButton label={collapsed ? 'Expand navigation' : 'Collapse navigation'} className="sidebar-toggle" onClick={() => setCollapsed(value => !value)}>{collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}</IconButton><InternalLink href="/" navigate={navigate} className="brand-wordmark"><span className="brand-mark">W<span>.</span></span><span>The Workbench<small>PARTHIV BINISH</small></span></InternalLink></div>
      <button type="button" className="global-search-trigger" aria-label="Search the Workbench" onClick={() => setSearchOpen(true)}><Search size={17} /><span>Search the Workbench</span><kbd>Ctrl K</kbd></button>
      <div className="topbar-actions"><label className="audience-select"><span>READING AS</span><select aria-label="Reading as" value={audience} onChange={event => setAudience(event.target.value)}>{AUDIENCES.map(item => <option key={item}>{item}</option>)}</select><ChevronDown size={13} /></label><button type="button" className="resume-button" aria-label="Download résumé as a text file" title="Download résumé as a text file" onClick={downloadResume}><FileDown size={15} /><span>Résumé</span></button><IconButton label={theme === 'system' ? 'Choose a manual theme' : themeIsDark ? 'Switch to light theme' : 'Follow system theme'} title={theme === 'system' ? 'Theme: system' : 'Theme: ' + theme} onClick={() => setTheme(theme === 'system' ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'light' : 'dark') : themeIsDark ? 'light' : 'system')}>{theme === 'system' ? <Monitor size={17} /> : themeIsDark ? <Sun size={17} /> : <Moon size={17} />}</IconButton></div>
    </header>
    <div className="app-body">
      <aside className="sidebar" aria-label="Main navigation"><div className="sidebar-section-label">WORKSPACE</div><nav>{NAV.map(item => { const Icon = item.icon; return <InternalLink key={item.href} href={item.href} navigate={navigate} className={'nav-link ' + (navActive === item.href ? 'is-active' : '')} aria-current={navActive === item.href ? 'page' : undefined} title={collapsed ? item.label : undefined}><Icon size={17} /><span>{item.label}</span>{item.href === '/catalog' && <span className="nav-count">03</span>}</InternalLink>; })}</nav><div className="sidebar-bottom"><span className="sidebar-dot" /><span>THE WORKBENCH / PERSONAL PORTAL</span></div></aside>
      <main className="main-content" id="main-content"><div className="content-inner">{!isHome && <div className="breadcrumbs"><InternalLink href="/" navigate={navigate}>Home</InternalLink><ChevronRight size={12} /><span>{meta[0].split(' — ')[0]}</span></div>}{page}</div><footer className="app-footer"><span>THE WORKBENCH / PARTHIV BINISH</span><span>I build it, and I know how to keep it running.</span><span>HYDERABAD · INDIA</span></footer></main>
    </div>
    <nav className="mobile-bottom-nav" aria-label="Quick navigation">{NAV.slice(0, 4).map(item => { const Icon = item.icon; return <InternalLink key={item.href} href={item.href} navigate={navigate} className={navActive === item.href ? 'is-active' : ''}><Icon size={18} /><span>{item.label}</span></InternalLink>; })}<button type="button" onClick={() => setMobileMore(true)}><Menu size={18} /><span>More</span></button></nav>
    <MobileMore open={mobileMore} onClose={() => setMobileMore(false)} navigate={navigate} />
    <SearchDialog open={searchOpen} onClose={closeSearch} navigate={navigate} />
  </div>;
}
