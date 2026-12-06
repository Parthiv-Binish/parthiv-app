import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, BriefcaseBusiness, CheckCircle2, ChevronRight, Download, ExternalLink, FolderKanban, Home, Mail, Menu, MoreHorizontal, Moon, Search, Sun, X } from 'lucide-react';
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
  if (clean === '/privacy-policy') return { page: 'privacy', slug: null };
  if (clean === '/cookie-policy') return { page: 'cookies', slug: null };
  if (clean === '/terms') return { page: 'terms', slug: null };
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
  const [form, setForm] = useState({ name: '', email: '', company: '', projectType: 'Website / portfolio', message: '' });
  const submitEnquiry = event => {
    event.preventDefault();
    const subject = `Project enquiry — ${form.projectType}`;
    const body = [
      'Hello Parthiv,', '',
      'I would like to discuss a project.',
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      `Company / organisation: ${form.company || 'Not provided'}`,
      `Project type: ${form.projectType}`, '',
      'Project details:',
      form.message, '', 'Sent from parthiv.app'
    ].join('\\n');
    window.location.href = `mailto:parthivbinish2004@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  return <div className="page"><SectionHeading eyebrow="GET IN TOUCH" title="Discuss a project" description="Share a little about what you are planning. Your email app will open with the details filled in, ready for you to review and send."/>
    <div className="contact-layout">
      <form className="panel enquiry-form" onSubmit={submitEnquiry}>
        <div className="form-heading"><div><span className="eyebrow">PROJECT ENQUIRY</span><h2>Tell me what you have in mind</h2></div><span className="form-email"><Mail size={14}/> EMAIL</span></div>
        <div className="enquiry-grid">
          <label>Your name<input required autoComplete="name" value={form.name} onChange={event => setForm({ ...form, name: event.target.value })} placeholder="Your name"/></label>
          <label>Email address<input required type="email" autoComplete="email" value={form.email} onChange={event => setForm({ ...form, email: event.target.value })} placeholder="you@example.com"/></label>
          <label className="enquiry-full">Company / organisation <span className="optional-label">OPTIONAL</span><input autoComplete="organization" value={form.company} onChange={event => setForm({ ...form, company: event.target.value })} placeholder="Company or team name"/></label>
          <label className="enquiry-full">What would you like to work on?<select value={form.projectType} onChange={event => setForm({ ...form, projectType: event.target.value })}><option>Website / portfolio</option><option>Web application</option><option>Service portal / workflow</option><option>IT operations / ServiceNow</option><option>UI / UX improvement</option><option>Other collaboration</option></select></label>
          <label className="enquiry-full">Project details<textarea required rows="5" value={form.message} onChange={event => setForm({ ...form, message: event.target.value })} placeholder="A short overview, goals, requirements or timeline..."/></label>
        </div>
        <div className="enquiry-submit"><span>Opens your default email application. Nothing is sent automatically.</span><button className="primary-button" type="submit">Prepare email <ArrowUpRight size={15}/></button></div>
      </form>
      <aside className="contact-aside"><div className="panel contact-note"><span className="eyebrow">DIRECT EMAIL</span><h3>Prefer a simple email?</h3><a href="mailto:parthivbinish2004@gmail.com">parthivbinish2004@gmail.com <ArrowUpRight size={14}/></a><p>For project discussions, professional enquiries and collaboration.</p></div>
        <div className="contact-links">{contactLinks.map(link => <a className="panel contact-link-card" key={link.href} href={link.href} target="_blank" rel="noreferrer"><span><ExternalLink size={20}/></span><div><b>{link.label === 'GITHUB' ? 'GitHub' : 'LinkedIn'}</b><small>{link.href.replace('https://', '')}</small></div><ArrowUpRight size={16}/></a>)}</div>
      </aside>
    </div>
  </div>;
}



function PolicyPage({ type }) {
  const policies = {
    privacy: {
      eyebrow: 'LEGAL / PRIVACY', title: 'Privacy Policy',
      intro: 'This policy explains what information is handled when you visit parthiv.app, why it is used and how to contact the site owner about privacy.',
      sections: [
        ['Who operates this website', 'parthiv.app is an independent personal portfolio operated by Parthiv Binish, India. For privacy questions or requests, email parthivbinish2004@gmail.com.'],
        ['Information this website collects', 'The portfolio does not provide visitor accounts, checkout or newsletter subscriptions. Its project-enquiry form prepares an email in your own email application; it does not transmit form data to a website server. The site does not ask you to submit personal information to browse it. If you email the site owner or contact a linked profile, the information you choose to send (such as your name, email address and message) will be handled to respond to that enquiry.'],
        ['Technical and security information', 'The hosting, content-delivery and security providers used to deliver the website may process technical request data such as IP address, browser and device details, requested pages, timestamps and security events in their server logs. These logs are managed under the relevant provider terms and retention settings; the site owner does not use them to build advertising profiles.'],
        ['Local browser storage', 'The site stores a small number of preferences in your browser: parthiv-theme and parthiv-audience in local storage, and parthiv-splash-seen in session storage. These remember your display theme, portfolio audience view and whether the short intro has appeared during the current tab session. They are not used to identify you, track you across websites or serve advertising. See the Cookie Policy for details.'],
        ['Why information is used', 'Information voluntarily sent by email is used to reply to your enquiry and, where relevant, discuss a project or collaboration. Technical logs may be used by infrastructure providers and the site owner for delivery, abuse prevention, troubleshooting and security. Information is not sold, rented or used for targeted advertising by this portfolio.'],
        ['Sharing and external services', 'The website links to external services such as GitHub and LinkedIn. Opening those links takes you to the relevant provider, which processes information under its own privacy terms. Hosting and security providers may process technical data as needed to operate the website. This site does not control third-party privacy practices.'],
        ['Retention and security', 'Email correspondence is retained only as long as reasonably needed to respond, maintain relevant business records or address legal and security matters. Browser preferences remain on your device until cleared. Appropriate reasonable steps are taken to protect information under the site owner’s control, but no internet transmission or storage system can be guaranteed completely secure.'],
        ['Your choices and requests', 'You can clear this site’s local and session storage through your browser settings. You may request access, correction or deletion of personal information you have sent directly by emailing the address below. Requests will be reviewed and handled where applicable law requires or permits.'],
        ['Indian data protection framework', 'This website is operated from India. Applicable requirements may include the Information Technology Act and relevant rules, and the Digital Personal Data Protection Act, 2023 together with the Digital Personal Data Protection Rules, 2025. The DPDP framework has a phased commencement schedule: most substantive obligations are scheduled to commence on 13 May 2027. This notice is intended to provide transparency now; it is not a claim of government approval or a legal compliance certification.'],
        ['Privacy contact and grievance requests', 'For a privacy question, complaint or request relating to information you have sent to this site, contact Parthiv Binish at parthivbinish2004@gmail.com. Include enough detail to identify your request, but do not send passwords, identity documents or other sensitive information unless specifically necessary and requested through a secure channel.'],
        ['Children', 'This portfolio is intended for a general professional audience and is not designed to collect personal information from children.'],
        ['Changes', 'This policy may be updated when the website’s features, service providers or applicable law change. The latest revision date is shown below.']
      ]
    },
    cookies: {
      eyebrow: 'LEGAL / BROWSER STORAGE', title: 'Cookie Policy',
      intro: 'The portfolio currently does not use advertising, analytics or cross-site tracking cookies. It uses browser storage for basic interface preferences.',
      sections: [
        ['Cookies used by the portfolio', 'The application code does not create or read browser cookies. No advertising, retargeting or analytics cookies are intentionally set by the portfolio.'],
        ['Local storage preferences', 'Two local-storage entries may be saved on your device: parthiv-theme (light or dark appearance) and parthiv-audience (recruiter, client or developer view). They persist until you clear this site’s browser data. They are functional preferences and are not sent to the site as tracking identifiers.'],
        ['Session storage', 'The application may save parthiv-splash-seen in session storage so the brief intro is not repeatedly shown in the same tab session. Session storage is cleared by the browser when that tab session ends.'],
        ['Third-party websites', 'Links to GitHub, LinkedIn and other external websites may use their own cookies or similar technologies when you visit them. Their practices are governed by their own policies, not this one. Hosting or security infrastructure may also use strictly necessary technologies to deliver or protect the service.'],
        ['Managing browser data', 'You can remove this website’s local storage, session storage and any site cookies using your browser’s site-data or privacy settings. Clearing preferences may reset the selected theme and audience view.'],
        ['Consent and future changes', 'Because the current application uses only functional browser preferences and does not intentionally set optional tracking cookies, it does not display a marketing-cookie consent banner. If optional analytics, advertising or other non-essential cookies are introduced, the site should be updated to provide clear information and obtain any consent required by applicable law before those technologies run.']
      ]
    },
    terms: {
      eyebrow: 'LEGAL / WEBSITE USE', title: 'Terms of Use',
      intro: 'These terms apply when you access and use parthiv.app, an independent personal portfolio and professional information website.',
      sections: [
        ['Website purpose', 'This website presents professional background, skills, selected projects, case studies and services that may be discussed. It is informational and is not an offer, guarantee of availability or a binding proposal for services.'],
        ['Accuracy and project status', 'Content is provided in good faith and may be updated. Project entries distinguish implemented work from prototypes, studies and proposed designs where known. You should verify important details directly before relying on them.'],
        ['Intellectual property', 'Unless otherwise stated, original text, layout and portfolio materials are owned by or used with permission of the site owner. Third-party names, trademarks, logos and linked materials belong to their respective owners. You may link to public pages, but may not reproduce substantial material or imply endorsement without permission.'],
        ['Acceptable use', 'Do not attempt to disrupt, probe, overload or gain unauthorised access to this website or its hosting infrastructure. Do not use the site to distribute malicious code, scrape personal information or violate applicable law.'],
        ['External links', 'Links to third-party websites are provided for convenience and context. The site owner does not control their content, availability, security or privacy practices and is not responsible for them.'],
        ['Services and project enquiries', 'Any development or consulting engagement requires a separate written agreement covering scope, fees, timelines, deliverables, ownership, support and other applicable terms. No client relationship is created merely by browsing this website or sending an enquiry.'],
        ['Availability and liability', 'The website is provided on an “as is” and “as available” basis. To the extent permitted by applicable law, the site owner does not warrant uninterrupted availability or that all content will be error-free, and is not liable for indirect loss arising from use of the website. Nothing in these terms excludes liability that cannot lawfully be excluded.'],
        ['Governing law', 'These terms are governed by the laws of India. Any dispute is subject to the jurisdiction of courts having competent jurisdiction in India, subject to applicable law.'],
        ['Contact and updates', 'Questions about these terms may be sent to parthivbinish2004@gmail.com. These terms may be revised as the website changes; the latest revision date appears below.']
      ]
    }
  };
  const policy = policies[type] || policies.privacy;
  return <div className="page legal-page">
    <SectionHeading eyebrow={policy.eyebrow} title={policy.title} description={policy.intro}/>
    <div className="legal-meta">LAST UPDATED: 7 DECEMBER 2026 · OPERATOR: PARTHIV BINISH · INDIA</div>
    <article className="panel legal-document">
      {policy.sections.map(([heading, body], index) => <section className="legal-section" key={heading}><h2>{String(index + 1).padStart(2, '0')} / {heading}</h2><p>{body}</p></section>)}
      <section className="legal-section legal-contact"><h2>Privacy & site contact</h2><p>Parthiv Binish · India</p><a href="mailto:parthivbinish2004@gmail.com">parthivbinish2004@gmail.com</a></section>
    </article>
    <p className="legal-note">This page is a practical website notice, not legal advice. The operator should review it if data collection, analytics, advertising, forms, accounts or other services are added.</p>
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
  if (service) return [service.title + ' — Development Work | Parthiv Binish', 'A portfolio entry showcasing Parthiv Binish’s ' + service.title.toLowerCase() + ' capabilities and related technical work.'];
  const metadata = {
    '/': ['Parthiv Binish | Developer & Engineer Portfolio', 'Personal portfolio of Parthiv Binish — Developer and Engineer. Explore software projects, professional experience, technical skills and network operations work.'],
    '/experience': ['Experience | Parthiv Binish', 'Professional experience, education and training.'],
    '/projects': ['Projects | Parthiv Binish', 'Selected applications, prototypes and case studies by Parthiv Binish.'],
    '/skills': ['Skills & Tools | Parthiv Binish', 'Network operations, monitoring, infrastructure and software development skills.'],
    '/services': ['Development Capabilities | Parthiv Binish', 'A showcase of Parthiv Binish’s software development capabilities and selected technical work.'],
    '/now': ['Now | Parthiv Binish', 'A current snapshot of Parthiv Binish’s focus and priorities.'],
    '/knowledge': ['Knowledge | Parthiv Binish', 'Technical notes and knowledge articles by Parthiv Binish.'],
    '/resume': ['Résumé | Parthiv Binish', 'ATS-friendly résumé for Parthiv Binish.'],
    '/contact': ['Contact | Parthiv Binish', 'Public professional profiles and contact links for Parthiv Binish.'],
    '/privacy-policy': ['Privacy Policy | Parthiv Binish', 'How parthiv.app handles information, browser storage and privacy requests.'],
    '/cookie-policy': ['Cookie Policy | Parthiv Binish', 'Browser storage and cookie practices on parthiv.app.'],
    '/terms': ['Terms of Use | Parthiv Binish', 'Terms for using the parthiv.app portfolio website.']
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
  const [isOnline, setIsOnline] = useState(true);
  const route = routeFor(path);
  const activeProject = route.page === 'project' ? builds.find(item => item.slug === route.slug) : null;
  const current = NAV.find(item => item.id === route.page) || ({ service: { label: 'Services' }, now: { label: 'Now' }, resume: { label: 'Résumé' }, project: { label: 'Projects' }, privacy: { label: 'Privacy Policy' }, cookies: { label: 'Cookie Policy' }, terms: { label: 'Terms of Use' } }[route.page] || NAV[0]);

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
  else if (route.page === 'privacy') content = <PolicyPage type="privacy"/>;
  else if (route.page === 'cookies') content = <PolicyPage type="cookies"/>;
  else if (route.page === 'terms') content = <PolicyPage type="terms"/>;
  else if (route.page === 'notFound') content = <NotFoundPage onHome={() => navigate('/')}/>;
  else content = <HomePage audience={audience} onNavigate={navigate}/>;

  return <div className="portal-shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    { !isOnline && <div className="offline-banner" role="status">You're offline. Some external links may not be available.</div> }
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
      <nav className="mobile-bottom-nav" aria-label="Mobile primary navigation">
        {NAV.filter(item => ['home', 'experience', 'projects', 'contact'].includes(item.id)).map(item => {
          const Icon = item.id === 'home' ? Home : item.id === 'experience' ? BriefcaseBusiness : item.id === 'projects' ? FolderKanban : Mail;
          const active = route.page === item.id || (route.page === 'project' && item.id === 'projects');
          return <button key={item.id} className={'mobile-bottom-item ' + (active ? 'active' : '')} aria-current={active ? 'page' : undefined} onClick={() => navigate(item.path)}><Icon size={19}/><span>{item.id === 'experience' ? 'Work' : item.label}</span></button>;
        })}
        <button className="mobile-bottom-item" onClick={() => setMobileOpen(true)} aria-label="More navigation"><MoreHorizontal size={20}/><span>More</span></button>
      </nav>
      <main className="main-area" id="main-content" tabIndex={-1}>
        <div className="breadcrumb"><span>Parthiv</span><ChevronRight size={13}/><b>{route.page === 'project' ? activeProject?.title || 'Project' : current.label}</b></div>
        <ErrorBoundary key={path}>{content}</ErrorBoundary>
      </main>
    </div>
    {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} onNavigate={navigate}/>}
    {splashVisible && <IntroSplash onSkip={() => setSplashVisible(false)}/>}
    <footer className="global-footer"><span>PARTHIV / PORTFOLIO</span><span>Independent personal portfolio</span><div className="footer-legal"><a href="/privacy-policy">Privacy</a><a href="/cookie-policy">Cookies</a><a href="/terms">Terms</a></div><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12}/></a></footer>
  </div>;
}
