import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Clapperboard, Film, Github, Linkedin, Play, Ticket, X, Menu, MonitorPlay, RadioTower, Code2, Database, ShieldCheck, Network, ChevronRight } from 'lucide-react';

const projects = [
 {n:'01',name:'VALO Community',genre:'WEB PLATFORM',year:'2025',runtime:'A COMMUNITY PLATFORM',desc:'A place to discover Kick and YouTube streamers. Built around the idea of making creator discovery feel more connected.',stack:'React · FastAPI · Supabase',href:'https://github.com/Parthiv-Binish/valo-community',art:'valo',rating:'FEATURED PROJECT'},
 {n:'02',name:'GreenGrid Solar Platform',genre:'SOLAR OPERATIONS / CASE STUDY',year:'2026',runtime:'ENERGY, REIMAGINED',desc:'A feasibility and solution-design study for connected solar operations, from enquiries and project delivery to service workflows and future device monitoring.',stack:'React · FastAPI · PostgreSQL · IoT',href:'https://github.com/Parthiv-Binish/Kerala-Solar',art:'solar',rating:'CASE STUDY'},
 {n:'03',name:'Chirackal Ayurveda',genre:'DIGITAL TRANSFORMATION',year:'2026',runtime:'CARE MEETS SYSTEMS',desc:'A client discovery and planning study for digitising hospital and pharmacy workflows, from outpatient journeys to prescription-linked dispensing.',stack:'Workflow design · Business discovery',href:'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-',art:'clinic',rating:'CASE STUDY'},
 {n:'04',name:'Face Detection',genre:'COMPUTER VISION',year:'2024',runtime:'A MACHINE VISION STUDY',desc:'A Python and OpenCV experiment exploring real-time face detection and visual recognition.',stack:'Python · OpenCV',href:'https://github.com/Parthiv-Binish/Face-Detection',art:'vision',rating:'EXPERIMENT'},
 {n:'05',name:'Utharam Browser',genre:'DESKTOP SOFTWARE',year:'2024',runtime:'A DIFFERENT WINDOW',desc:'A desktop browser experiment built with Python, exploring a lightweight browsing experience.',stack:'Python',href:'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-',art:'browser',rating:'EXPERIMENT'}
];
const tools=['ThousandEyes','Cisco DNA Center','Cisco vManage','Datadog','Nagios Core','ServiceNow','Liebert SiteScan Web','EcoStruxure IT DCE','Infoblox'];
const skillGroups=[
 {icon:Code2,title:'Programming',items:'C · C++ · JavaScript · Python · PHP · HTML · CSS · React'},
 {icon:MonitorPlay,title:'Frameworks',items:'Node.js · NestJS · FastAPI · Django · Flutter · MERN'},
 {icon:Database,title:'Data & tools',items:'MySQL · MongoDB · PostgreSQL · Supabase · Redis · Git'},
 {icon:ShieldCheck,title:'Systems & security',items:'Linux administration · Cybersecurity fundamentals · Cyber Security Analytics'}
];
function PosterArt({type}){
 return <div className={'poster-art '+type} aria-hidden="true">
  {type==='valo'&&<><div className="valo-orbit v1"/><div className="valo-orbit v2"/><div className="valo-core">V</div><div className="art-caption">FIND YOUR<br/><i>COMMUNITY.</i></div><span className="art-stamp">LIVE / CONNECT</span></>}
  {type==='solar'&&<><div className="solar-disc"/><div className="solar-panels"><i/><i/><i/><i/><i/><i/></div><div className="art-caption">POWER<br/><i>THE FUTURE.</i></div><span className="art-stamp">ENERGY / 2026</span></>}
  {type==='clinic'&&<><div className="clinic-cross">+</div><div className="clinic-lines"><i/><i/><i/></div><div className="art-caption">CARE<br/><i>IN MOTION.</i></div><span className="art-stamp">CHIRACKAL / SYSTEMS</span></>}
  {type==='vision'&&<><div className="vision-face"><i/><i/><i/><i/></div><div className="vision-scan"/><div className="art-caption">SEEING<br/><i>BEYOND.</i></div><span className="art-stamp">COMPUTER VISION</span></>}
  {type==='browser'&&<><div className="browser-orbit"/><div className="browser-u">U<span>.</span></div><div className="art-caption">A NEW<br/><i>WINDOW.</i></div><span className="art-stamp">UTHARAM / PYTHON</span></>}
 </div>
}
function Reveal({children,className=''}){return <div className={'reveal '+className}>{children}</div>}
export default function App(){
 const [entered,setEntered]=useState(false),[menu,setMenu]=useState(false),[active,setActive]=useState('trailer');
 useEffect(()=>{
  const els=document.querySelectorAll('.reveal');
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(e=>e.classList.add('shown'));return}
  const obs=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');obs.unobserve(e.target)}}),{threshold:.12});
  els.forEach(e=>obs.observe(e));return()=>obs.disconnect();
 },[entered]);
 useEffect(()=>{const onScroll=()=>{const ids=['trailer','projects','experience','about','contact'];let current='trailer';ids.forEach(id=>{const el=document.getElementById(id);if(el&&el.getBoundingClientRect().top<innerHeight*.45)current=id});setActive(current)};window.addEventListener('scroll',onScroll,{passive:true});return()=>window.removeEventListener('scroll',onScroll)},[]);
 const enter=()=>{setEntered(true);setTimeout(()=>document.getElementById('trailer')?.scrollIntoView({behavior:'smooth'}),350)};
 const closeMenu=()=>setMenu(false);
 return <main className="cinema" id="top">
  <div className="film-grain"/>
  <div className="gate-screen" aria-hidden={!entered} style={{pointerEvents:entered?'none':'auto'}}>
   <div className="curtain curtain-left"/><div className="curtain curtain-right"/>
   <div className="gate-content"><div className="gate-mark"><Clapperboard size={22}/> PB PICTURES</div><div className="gate-rule"/><p>AN ORIGINAL STORY BY</p><h1>PARTHIV<br/><em>BINISH</em></h1><span className="gate-sub">ENGINEERING · SYSTEMS · IDEAS</span><button onClick={enter}><Play size={13} fill="currentColor"/> ENTER THE CINEMA</button><small>PLEASE TAKE YOUR SEAT</small></div>
  </div>
  <header className="cinema-nav"><a className="cinema-brand" href="#top"><span>PB</span><i>PICTURES</i></a><div className="nav-center"><span className="on-air"/> NOW SHOWING <b>·</b> THE PARTHIV STORY</div><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button><nav className={menu?'open':''}><a className={active==='projects'?'current':''} href="#projects" onClick={closeMenu}>THE FILMS</a><a className={active==='experience'?'current':''} href="#experience" onClick={closeMenu}>CHAPTERS</a><a className={active==='about'?'current':''} href="#about" onClick={closeMenu}>THE STORY</a><a href="#contact" onClick={closeMenu}>CONTACT</a></nav><a className="ticket-link" href="#projects"><Ticket size={14}/> GET A TICKET</a></header>
  <section className="opening-scene" id="trailer">
   <div className="spotlight spotlight-a"/><div className="spotlight spotlight-b"/>
   <div className="opening-meta"><span>PB PICTURES PRESENTS</span><span>EST. 2004 · INDIA</span></div>
   <div className="opening-title"><div className="title-overline"><span/> A STORY OF SYSTEMS & CURIOSITY <span/></div><h1>THE ART OF<br/><em>MAKING THINGS</em><br/>WORK<span className="period">.</span></h1><div className="title-bottom"><p>One part infrastructure. One part software.<br/>A lifetime of figuring out how things work.</p><a href="#projects" className="watch-trailer"><span><Play size={15} fill="currentColor"/></span> WATCH THE WORK <ArrowDown size={14}/></a></div></div>
   <div className="film-credit"><span>STARRING</span><b>PARTHIV BINISH</b><span>INFRASTRUCTURE SUPPORT ENGINEER / DEVELOPER</span></div>
   <div className="screen-bottom"><span>FEATURE PRESENTATION <i>·</i> 2026</span><span>SCROLL TO PLAY <ArrowDown size={13}/></span><span>01 — 06</span></div>
   <div className="curtain-edge left-edge"/><div className="curtain-edge right-edge"/>
  </section>
  <section className="intertitle"><div className="intertitle-line"/><span>THE STORY SO FAR</span><div className="intertitle-line"/><p>Every system has a story. This is mine.</p></section>
  <section className="films-section" id="projects">
   <div className="section-heading reveal"><div><span className="chapter-kicker">REEL 01 <i>·</i> SELECTED WORKS</span><h2>NOW <em>SHOWING.</em></h2></div><p>A collection of things built, explored and imagined. Select a poster to view its source.</p></div>
   <div className="poster-grid">{projects.map((p,i)=><article className={'movie-poster reveal poster-'+p.art} key={p.n} style={{'--poster-delay':i*80+'ms'}}><a href={p.href} target="_blank" rel="noreferrer" className="poster-link" aria-label={'Open '+p.name+' on GitHub'}><div className="poster-top"><span>PB ORIGINALS</span><span>{p.n} / 05</span></div><PosterArt type={p.art}/><div className="poster-bottom"><span>{p.genre}</span><ArrowUpRight size={17}/></div></a><div className="poster-info"><div><h3>{p.name}</h3><p>{p.desc}</p></div><div className="poster-meta"><span>{p.year}</span><span>{p.rating}</span></div><div className="poster-stack">{p.stack}</div></div></article>)}</div>
   <div className="reel-footer"><span>MORE STORIES IN THE ARCHIVE</span><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">EXPLORE ALL FILMS ON GITHUB <ArrowUpRight size={14}/></a></div>
  </section>
  <section className="chapter-section" id="experience">
   <div className="chapter-bg-number">02</div><div className="chapter-inner"><div className="chapter-heading reveal"><span className="chapter-kicker">REEL 02 <i>·</i> THE DAY JOB</span><h2>BEHIND THE<br/><em>SCENES.</em></h2><p>Where the real-world plot unfolds: enterprise infrastructure, network operations and the discipline of keeping systems running.</p></div>
    <article className="credit-card reveal"><div className="credit-top"><span>CAST & CREW / CURRENT ROLE</span><span className="current-tag"><i/> ONGOING</span></div><div className="credit-main"><div><span className="credit-label">THE PRODUCTION HOUSE</span><h3>Tata Consultancy<br/>Services</h3><p>Infrastructure Support Engineer<br/>Network Operations · TMNA Project</p></div><div className="credit-date"><span>IN PRODUCTION</span><b>AUG<br/>2025 —</b></div></div><div className="credit-description">Monitoring network health, investigating incidents, coordinating with site teams and vendors, and supporting troubleshooting, escalation and service restoration for enterprise connectivity.</div><div className="credits-divider"/><div className="credits-label">TOOLS OF THE TRADE / TECHNICAL CREDITS</div><div className="credits-tools">{tools.map(t=><span key={t}>{t}</span>)}</div></article>
   </div>
  </section>
  <section className="story-section" id="about"><div className="story-copy reveal"><span className="chapter-kicker">REEL 03 <i>·</i> THE LEAD</span><h2>MEET THE<br/><em>OPERATOR.</em></h2><p className="story-lead">Hey, I’m Parthiv.</p><p>I work where reliable systems meet thoughtful software. By profession, I support enterprise network operations. By curiosity, I build products, explore ideas and learn how technology can work better for people.</p><div className="story-facts"><div><span>BASED IN</span><b>India</b></div><div><span>EDUCATION</span><b>BCA · 2022–2025</b></div><div><span>UNIVERSITY</span><b>Mahatma Gandhi University</b></div></div></div><div className="story-visual reveal"><div className="spotlight-disc"/><div className="story-monogram">P<span>.</span></div><div className="story-visual-caption"><span>CHARACTER STUDY / 001</span><b>CURIOUS BY DESIGN.</b></div><div className="story-frame-no">PB — 01</div></div></section>
  <section className="toolkit-section"><div className="toolkit-heading reveal"><span className="chapter-kicker">REEL 04 <i>·</i> THE TOOLKIT</span><h2>THE <em>TECHNICAL</em><br/>CAST.</h2><p>Different disciplines. One growing toolkit.</p></div><div className="toolkit-grid">{skillGroups.map(({icon:Icon,title,items},i)=><article className="toolkit-card reveal" key={title}><span className="toolkit-no">0{i+1}</span><Icon size={20}/><h3>{title}</h3><p>{items}</p></article>)}</div></section>
  <section className="finale-section" id="contact"><div className="finale-glow"/><div className="finale-content reveal"><span className="chapter-kicker">THE FINAL SCENE <i>·</i> YOUR TURN</span><h2>WHAT SHOULD<br/>WE <em>MAKE NEXT?</em></h2><p>For opportunities, collaborations or a problem worth exploring — let's start a conversation.</p><div className="finale-actions"><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><Linkedin size={17}/> CONNECT ON LINKEDIN <ArrowUpRight size={14}/></a><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github size={17}/> VISIT GITHUB <ArrowUpRight size={14}/></a></div></div><div className="end-credits"><div className="credit-rule"/><span>WRITTEN & DIRECTED BY</span><b>PARTHIV BINISH</b><span>INFRASTRUCTURE · SOFTWARE · CURIOSITY</span><div className="credit-rule"/><footer><span>PB PICTURES © 2026</span><span>MADE WITH INTENTION IN INDIA</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer></div></section>
 </main>
}