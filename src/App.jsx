import { useEffect, useMemo, useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin, Code2, Cpu, Database, Shield, Network, Layers3, Terminal, Globe2, Zap, Crosshair, Menu, X, ExternalLink, Radio, Trophy, Map, BriefcaseBusiness, GraduationCap, ChevronRight } from 'lucide-react';

const projects = [
  { id:'01', name:'VALO Community', type:'WEB PLATFORM', year:'2025', category:'web', status:'PLAYABLE BUILD', desc:'A community platform for discovering Kick and YouTube streamers, built around discovery and creator communities.', stack:['React','FastAPI','Supabase'], href:'https://github.com/Parthiv-Binish/valo-community', color:'cyan', glyph:'V' },
  { id:'02', name:'Face Detection', type:'COMPUTER VISION', year:'2024', category:'systems', status:'EXPERIMENT', desc:'A Python and OpenCV experiment exploring real-time face detection and computer vision fundamentals.', stack:['Python','OpenCV'], href:'https://github.com/Parthiv-Binish/Face-Detection', color:'violet', glyph:'◉' },
  { id:'03', name:'Utharam Browser', type:'DESKTOP SOFTWARE', year:'2024', category:'systems', status:'PROTOTYPE', desc:'A desktop browser experiment built with Python, focused on the fundamentals of a browsing experience.', stack:['Python'], href:'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-', color:'amber', glyph:'U' },
  { id:'04', name:'Chirackal Ayurveda Hospital & Pharmacy', type:'DIGITAL TRANSFORMATION', year:'2026', category:'case-study', status:'PLANNING STUDY', desc:'A client discovery and planning study for digitising paper-based hospital and pharmacy operations, from outpatient workflows to prescription-linked and retail dispensing.', stack:['Business discovery','Workflow design','Privacy & access planning'], href:'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-', color:'green', glyph:'+' },
  { id:'05', name:'GreenGrid Solar Platform', type:'SOLAR OPERATIONS', year:'2026', category:'case-study', status:'SOLUTION DESIGN', desc:'A feasibility and solution-design study for connected solar operations across enquiries, project delivery, finance, service workflows and future device monitoring.', stack:['React + TypeScript','FastAPI','PostgreSQL','IoT architecture'], href:'https://github.com/Parthiv-Binish/Kerala-Solar', color:'green', glyph:'☼' }
];
const filters=[['all','ALL MISSIONS'],['web','WEB'],['systems','SYSTEMS'],['case-study','CASE STUDIES']];
const tools=['ThousandEyes','Cisco DNA Center','Cisco vManage','Datadog','Nagios Core','ServiceNow','Liebert SiteScan Web','EcoStruxure IT DCE','Infoblox'];
const skills=[
 {icon:Code2,title:'Code & interface',level:'CORE LOADOUT',items:['C / C++','JavaScript','Python','PHP','HTML / CSS','React']},
 {icon:Cpu,title:'Backend & frameworks',level:'BUILD SYSTEMS',items:['Node.js','NestJS','FastAPI','Django','Flutter','MERN stack']},
 {icon:Database,title:'Data & developer tools',level:'UTILITY BELT',items:['MySQL','MongoDB','PostgreSQL','Supabase','Redis','Git']},
 {icon:Shield,title:'Systems & security',level:'DEFENCE',items:['Linux administration','Cybersecurity fundamentals','Cyber Security Analytics']}
];
const quests=[
 ['01','UNDERSTAND','Map the problem, the people and the environment.'],
 ['02','EXPLORE','Connect ideas across systems, software and experience.'],
 ['03','BUILD','Turn a clear direction into something useful and real.']
];
function ProjectCard({p,index}){return <article className={'mission-card '+p.color} style={{'--card-index':index}}>
  <a className="mission-art" href={p.href} target="_blank" rel="noreferrer" aria-label={'Open '+p.name+' on GitHub'}>
    <div className="art-grid"></div><div className="art-orbit orbit-a"></div><div className="art-orbit orbit-b"></div>
    <span className="art-corner">PB / {p.id}</span><span className="art-glyph">{p.glyph}</span>
    <div className="art-interface"><span>PROJECT DATA // {p.year}</span><b>{p.name}</b><small>{p.status}</small></div>
    <span className="art-open"><ArrowUpRight size={18}/></span>
  </a>
  <div className="mission-meta"><span>{p.id} / {p.type}</span><span>{p.year}</span></div>
  <div className="mission-title"><h3>{p.name}</h3><a href={p.href} target="_blank" rel="noreferrer" aria-label={'View '+p.name+' source'}><Github size={18}/></a></div>
  <p>{p.desc}</p><div className="tag-row">{p.stack.map(s=><span key={s}>{s}</span>)}</div>
</article>}
function SectionTag({number,children}){return <div className="section-tag"><span>{number}</span><i></i>{children}</div>}
export default function App(){
 const [filter,setFilter]=useState('all');
 const [menuOpen,setMenuOpen]=useState(false);
 const [activeTab,setActiveTab]=useState('overview');
 const [booted,setBooted]=useState(false);
 const visibleProjects=useMemo(()=>filter==='all'?projects:projects.filter(p=>p.category===filter),[filter]);
 useEffect(()=>{const t=setTimeout(()=>setBooted(true),350);return()=>clearTimeout(t)},[]);
 useEffect(()=>{const els=[...document.querySelectorAll('[data-reveal]')];if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(e=>e.classList.add('revealed'));return}const ob=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');ob.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>ob.observe(e));return()=>ob.disconnect()},[]);
 const closeMenu=()=>setMenuOpen(false);
 return <main className={'game-shell '+(booted?'is-booted':'')}>
  <div className="scanlines" aria-hidden="true"></div><div className="ambient ambient-one"></div><div className="ambient ambient-two"></div>
  <header className="game-nav">
   <a className="logo-mark" href="#home" aria-label="Parthiv home"><span>PB</span><i>®</i></a>
   <div className="nav-coordinates"><span className="status-light"></span> PLAYER PROFILE <b>/</b> ONLINE</div>
   <button className="mobile-menu" onClick={()=>setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen?<X/>:<Menu/>}</button>
   <nav className={menuOpen?'nav-links open':'nav-links'}><a onClick={closeMenu} href="#missions">MISSIONS <span>01</span></a><a onClick={closeMenu} href="#profile">PROFILE <span>02</span></a><a onClick={closeMenu} href="#experience">EXPERIENCE <span>03</span></a><a onClick={closeMenu} href="#loadout">LOADOUT <span>04</span></a></nav>
   <a className="nav-contact" href="#contact">START A QUEST <ArrowUpRight size={15}/></a>
  </header>
  <section className="hero-game" id="home">
   <div className="hero-topline"><span><Crosshair size={13}/> PLAYER 001 / HUMAN INTERFACE</span><span>HYDERABAD, INDIA <i>·</i> IST +05:30</span></div>
   <div className="hero-layout">
    <div className="hero-copy">
     <div className="level-row"><span className="level-badge">LVL. 24</span><span>INDEPENDENT THINKER <b>✦</b> SYSTEMS BUILDER</span></div>
     <h1>PARTHIV<br/><em>BINISH</em><span className="hero-cursor">_</span></h1>
     <div className="hero-subtitle"><span className="bracket">[</span> INFRASTRUCTURE ENGINEER <i>+</i> DEVELOPER <span className="bracket">]</span></div>
     <p className="hero-description">I work where reliable systems meet thoughtful software. Exploring complex infrastructure by day, building useful digital experiences by curiosity.</p>
     <div className="hero-actions"><a className="btn-primary" href="#missions">EXPLORE MISSIONS <ArrowRight size={16}/></a><a className="btn-ghost" href="#contact">LET’S CONNECT <ArrowUpRight size={15}/></a></div>
    </div>
    <div className="hero-console">
     <div className="console-head"><span><Radio size={13}/> PLAYER STATUS</span><span className="console-live">● LIVE</span></div>
     <div className="avatar-stage"><div className="avatar-ring ring-outer"></div><div className="avatar-ring ring-inner"></div><div className="avatar-cross cross-one"></div><div className="avatar-cross cross-two"></div><div className="avatar-core"><span>PB</span><small>ONLINE</small></div><span className="orbit-label label-a">SYS / 01</span><span className="orbit-label label-b">DEV / 02</span><span className="orbit-label label-c">OPS / 03</span></div>
     <div className="console-stats"><div><small>CLASS</small><b>HYBRID BUILDER</b></div><div><small>REGION</small><b>INDIA / IN</b></div><div><small>STATUS</small><b className="available"><i></i> OPEN TO CONNECT</b></div></div>
     <div className="xp-row"><span>EXPERIENCE</span><div className="xp-track"><i></i></div><b>68%</b></div>
    </div>
   </div>
   <div className="hero-footer"><span>SCROLL TO NAVIGATE <ArrowDown size={13}/></span><span>BUILDING WITH INTENTION SINCE 2022</span><span>COORD: 17.3850° N / 78.4867° E</span></div>
  </section>
  <section className="ticker" aria-label="Areas of interest"><div>{Array.from({length:2}).map((_,i)=><span key={i}>NETWORK OPERATIONS <b>✳</b> SOFTWARE ENGINEERING <b>✳</b> SYSTEMS THINKING <b>✳</b> DIGITAL PRODUCTS <b>✳</b> CONTINUOUS LEARNING <b>✳</b></span>)}</div></section>
  <section className="missions-section section-wrap" id="missions">
   <div className="section-heading" data-reveal><div><SectionTag number="01">MISSION SELECT</SectionTag><h2>BUILT IN THE<br/><em>FIELD.</em></h2></div><p>A collection of builds, experiments and solution-design studies. Every mission links directly to its source repository.</p></div>
   <div className="filter-bar" data-reveal><div className="filter-label"><Map size={14}/> FILTER MISSIONS</div><div className="filter-options">{filters.map(([id,label])=><button key={id} className={filter===id?'active':''} onClick={()=>setFilter(id)}>{label}<span>{id==='all'?projects.length:projects.filter(p=>p.category===id).length}</span></button>)}</div></div>
   <div className="mission-grid">{visibleProjects.map((p,i)=><ProjectCard key={p.id} p={p} index={i}/>)}</div>
   <div className="github-more"><span>END OF CURRENT LOG <b>///</b> MORE REPOSITORIES IN THE ARCHIVE</span><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">OPEN GITHUB ARCHIVE <ArrowUpRight size={15}/></a></div>
  </section>
  <section className="profile-section" id="profile">
   <div className="section-wrap profile-inner">
    <div className="profile-title" data-reveal><SectionTag number="02">PLAYER PROFILE</SectionTag><h2>CURIOUS BY<br/><em>DEFAULT.</em></h2><p>I like understanding how things work before deciding how they should work better.</p></div>
    <div className="profile-content" data-reveal>
     <div className="profile-tabs"><button className={activeTab==='overview'?'active':''} onClick={()=>setActiveTab('overview')}>OVERVIEW</button><button className={activeTab==='principles'?'active':''} onClick={()=>setActiveTab('principles')}>CORE DIRECTIVES</button></div>
     {activeTab==='overview'?<div className="profile-panel"><span className="panel-index">PROFILE / 001</span><p>My work spans <strong>enterprise network operations</strong> and <strong>software development</strong>. I bring a practical mindset to complex systems and a curious one to the things I build — connecting the reliability of infrastructure with the usefulness of well-made software.</p><div className="profile-facts"><div><small>FOCUS</small><b>NETWORKS + SOFTWARE</b></div><div><small>APPROACH</small><b>LEARN / DESIGN / BUILD</b></div></div></div>:<div className="directive-list">{quests.map(([n,t,d])=><article key={n}><span>{n}</span><div><b>{t}</b><p>{d}</p></div><ChevronRight size={16}/></article>)}</div>}
    </div>
   </div>
  </section>
  <section className="experience-section section-wrap" id="experience">
   <div className="section-heading" data-reveal><div><SectionTag number="03">FIELD EXPERIENCE</SectionTag><h2>REAL-WORLD<br/><em>SYSTEMS.</em></h2></div><p>Enterprise infrastructure teaches you to think clearly, communicate well and stay calm when things matter.</p></div>
   <article className="experience-panel" data-reveal><div className="exp-side"><span>CAREER LOG / 001</span><div className="exp-emblem"><BriefcaseBusiness size={27}/></div><small>08.2025 — PRESENT</small><b className="current-status"><i></i> CURRENT ROLE</b></div><div className="exp-main"><div className="exp-company"><div><h3>Tata Consultancy Services</h3><h4>Infrastructure Support Engineer</h4></div><span>NETWORK OPERATIONS<br/>TMNA PROJECT</span></div><p>Monitor network health, review alerts and incidents, coordinate with site teams and ISPs/vendors, and support troubleshooting, escalation and service restoration for enterprise connectivity.</p><div className="tools-label"><span>ENVIRONMENT / TOOLKIT</span><span>09 SYSTEMS</span></div><div className="tools-list">{tools.map(t=><span key={t}>{t}</span>)}</div></div></article>
  </section>
  <section className="loadout-section" id="loadout"><div className="section-wrap"><div className="section-heading" data-reveal><div><SectionTag number="04">SKILL LOADOUT</SectionTag><h2>TOOLS OF<br/><em>THE TRADE.</em></h2></div><p>A growing toolkit across software, data, infrastructure and security fundamentals.</p></div><div className="skill-grid">{skills.map(({icon:Icon,title,level,items},i)=><article className="skill-panel" key={title} data-reveal><div className="skill-panel-head"><Icon size={19}/><span>LOADOUT / 0{i+1}</span></div><h3>{title}</h3><small>{level}</small><div className="skill-items">{items.map(item=><span key={item}>{item}</span>)}</div><div className="skill-panel-foot"><span>MODULES EQUIPPED</span><b>{String(items.length).padStart(2,'0')}</b></div></article>)}</div></div></section>
  <section className="education-section section-wrap" data-reveal><div><SectionTag number="05">KNOWLEDGE BASE</SectionTag><h2>FOUNDATION<br/><em>UNLOCKED.</em></h2></div><div className="education-card"><div className="education-icon"><GraduationCap size={25}/></div><div><span>2022 — 2025 / EDUCATION</span><h3>Bachelor of Computer Applications</h3><p>Mahatma Gandhi University</p><small>St. Joseph’s Academy of Higher Education & Research</small><div className="cert-chip"><Shield size={13}/> CYBER SECURITY ANALYTICS (CCSA)</div></div><b className="education-level">LVL 01</b></div></section>
  <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div className="contact-overline"><SectionTag number="06">NEXT OBJECTIVE</SectionTag><span>QUEST STATUS / AVAILABLE</span></div><h2>GOT A GOOD<br/>MISSION<span>?</span></h2><div className="contact-bottom"><p>For opportunities, collaborations, or a problem worth exploring — let’s make something meaningful.</p><div className="contact-buttons"><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><Linkedin size={17}/> CONNECT ON LINKEDIN <ArrowUpRight size={14}/></a><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github size={17}/> EXPLORE GITHUB <ArrowUpRight size={14}/></a></div></div><footer><a className="footer-logo" href="#home">PB<span>®</span></a><span>PARTHIV BINISH © 2026</span><span>DESIGNED TO KEEP EVOLVING <Zap size={12}/></span><a href="#home">BACK TO TOP ↑</a></footer></div></section>
 </main>
}
