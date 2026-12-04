import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Github, Linkedin, ArrowRight, Menu, X, Orbit, Network, Activity, Code2, Database, RadioTower, Terminal, Layers, MoveUpRight } from 'lucide-react';

const projects = [
 {n:'01',name:'Chirackal Ayurveda',kind:'DIGITAL TRANSFORMATION',year:'2026',desc:'A discovery and solution-design study for bringing hospital and pharmacy workflows into one considered digital system — from outpatient journeys to prescription-linked dispensing.',stack:['Workflow design','Product thinking','Operations'],url:'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-',mark:'C',tone:'coral'},
 {n:'02',name:'Kerala Solar',kind:'SOLAR OPERATIONS',year:'2026',desc:'A connected operations concept for solar enquiries, project delivery, finance, service workflows and a future-ready monitoring layer.',stack:['React / TypeScript','FastAPI','PostgreSQL'],url:'https://github.com/Parthiv-Binish/Kerala-Solar',mark:'K',tone:'blue'},
 {n:'03',name:'VALO Community',kind:'COMMUNITY PLATFORM',year:'2025',desc:'A platform concept for discovering Kick and YouTube streamers, with a focus on creator discovery and community connections.',stack:['React','FastAPI','Supabase'],url:'https://github.com/Parthiv-Binish/valo-community',mark:'V',tone:'violet'},
 {n:'04',name:'Face Detection',kind:'COMPUTER VISION',year:'2024',desc:'A Python and OpenCV experiment exploring real-time face detection and the practical foundations of computer vision.',stack:['Python','OpenCV'],url:'https://github.com/Parthiv-Binish/Face-Detection',mark:'◉',tone:'ink'},
 {n:'05',name:'Utharam Browser',kind:'DESKTOP SOFTWARE',year:'2024',desc:'A desktop browser experiment built with Python, exploring the fundamentals of a browsing experience.',stack:['Python'],url:'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-',mark:'U',tone:'gold'}
];
const tools=['ThousandEyes','Cisco DNA Center','Cisco vManage','Datadog','Nagios Core','ServiceNow','Liebert SiteScan Web','EcoStruxure IT DCE','Infoblox'];
const capabilities=[
 {icon:Network,name:'Network operations',items:'Monitoring · Incident response · Escalation · Service restoration'},
 {icon:Code2,name:'Software development',items:'JavaScript · Python · C / C++ · PHP · React'},
 {icon:Database,name:'Backend & data',items:'Node.js · NestJS · FastAPI · Django · PostgreSQL · MongoDB'},
 {icon:Terminal,name:'Systems & tooling',items:'Linux · Git · Supabase · Redis · Infrastructure platforms'}
];
function Label({children}){return <span className="eyebrow">{children}</span>}
export default function App(){
 const [selected,setSelected]=useState(0);
 const [menu,setMenu]=useState(false);
 const p=projects[selected];
 return <main className="atlas">
  <header className="masthead"><a className="wordmark" href="#top">P<span>/</span>B</a><div className="mast-center"><i/> AN INDEPENDENT PRACTICE IN SYSTEMS & SOFTWARE</div><button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button><nav className={menu?'open':''}><a href="#atlas" onClick={()=>setMenu(false)}>THE ATLAS</a><a href="#work" onClick={()=>setMenu(false)}>SELECTED WORK</a><a href="#practice" onClick={()=>setMenu(false)}>PRACTICE</a><a href="#contact" onClick={()=>setMenu(false)}>CONTACT ↗</a></nav></header>
  <section className="opening" id="top">
   <div className="opening-index"><Label>PROFILE / 2026</Label><span>17°23' N — 78°29' E</span></div>
   <div className="opening-title"><h1>Parthiv<br/><i>Binish.</i></h1><div className="opening-note"><span className="note-mark">↘</span><p>I work between the visible interface and the invisible systems that make it work.</p><a href="#atlas">TRACE THE WORK <ArrowDownRight size={16}/></a></div></div>
   <div className="opening-bottom"><span>INFRASTRUCTURE ENGINEER</span><span className="cross">✳</span><span>SOFTWARE DEVELOPER</span><span className="opening-year">EST. 2022 — ALWAYS IN PROGRESS</span></div>
   <div className="opening-stamp">FIELD<br/>NOTES<br/><b>PB—026</b></div>
  </section>
  <section className="atlas-section" id="atlas">
   <div className="section-rail"><Label>01 / THE ATLAS</Label><span>A map of overlapping disciplines</span></div>
   <div className="atlas-content"><div className="atlas-intro"><h2>Different layers.<br/><em>One point of view.</em></h2><p>Infrastructure, software and product thinking are not separate worlds. I’m interested in the connections between them — and what becomes possible when they work together.</p></div>
    <div className="constellation" aria-label="Interactive map of areas of work">
     <svg className="constellation-lines" viewBox="0 0 800 430" preserveAspectRatio="none" aria-hidden="true"><path d="M135 205 C260 20 420 25 505 130 S680 315 675 210"/><path d="M135 205 C190 380 390 395 505 130"/><path d="M505 130 C590 20 720 65 675 210"/><path d="M135 205 C350 235 470 245 675 210"/></svg>
     <div className="atlas-node node-ops"><span>01</span><RadioTower/><b>OPERATIONS</b><small>Reliability / Response</small></div>
     <div className="atlas-node node-build"><span>02</span><Code2/><b>DEVELOPMENT</b><small>Logic / Experience</small></div>
     <div className="atlas-node node-product"><span>03</span><Layers/><b>PRODUCT</b><small>People / Workflows</small></div>
     <div className="atlas-node node-core"><span>PB</span><small>THE CONNECTING<br/>POINT</small></div>
     <div className="map-caption">FIG. 01 — A WORKING MODEL, NOT A FIXED IDENTITY</div>
    </div>
   </div>
  </section>
  <section className="work-section" id="work">
   <div className="section-rail"><Label>02 / SELECTED WORK</Label><span>Projects, experiments & studies</span></div>
   <div className="work-content"><div className="work-heading"><h2>Things made<br/><em>to matter.</em></h2><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">FULL REPOSITORY <ArrowUpRight size={15}/></a></div>
    <div className="project-browser"><div className="project-index">{projects.map((item,i)=><button key={item.n} onClick={()=>setSelected(i)} className={selected===i?'selected':''}><span>{item.n}</span><b>{item.name}</b><ArrowUpRight size={14}/></button>)}</div>
     <article className={'project-sheet '+p.tone} key={p.n}><div className="sheet-top"><span>PROJECT FILE / {p.n}</span><span>{p.year} — {p.kind}</span></div><div className="sheet-art"><div className="sheet-orbit orbit-one"/><div className="sheet-orbit orbit-two"/><div className="sheet-coordinate">PB / WORK INDEX</div><strong>{p.mark}</strong><span className="sheet-axis">X—{p.n} / FIELD STUDY</span></div><div className="sheet-description"><h3>{p.name}</h3><p>{p.desc}</p><div className="sheet-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div><a href={p.url} target="_blank" rel="noreferrer">OPEN PROJECT <ArrowUpRight size={15}/></a></div></article>
    </div>
    <div className="work-foot"><span>SELECT A FILE TO EXPLORE</span><span>05 ENTRIES / SOURCE LINKS INCLUDED</span></div>
   </div>
  </section>
  <section className="practice-section" id="practice">
   <div className="section-rail"><Label>03 / PRACTICE</Label><span>What I bring to the table</span></div>
   <div className="practice-content"><div className="practice-intro"><h2>Grounded in<br/><em>the real world.</em></h2><p>Currently working in enterprise infrastructure support at Tata Consultancy Services on the TMNA project. My day-to-day work involves network health, incident coordination, troubleshooting and service restoration.</p><div className="role-note"><span>08.2025 — PRESENT</span><b>INFRASTRUCTURE SUPPORT ENGINEER</b><small>TATA CONSULTANCY SERVICES / INDIA</small></div></div>
    <div className="practice-list">{capabilities.map(({icon:Icon,name,items},i)=><article key={name}><span className="practice-no">0{i+1}</span><Icon/><div><h3>{name}</h3><p>{items}</p></div><ArrowUpRight className="practice-arrow"/></article>)}</div>
   </div>
   <div className="platform-strip"><Label>TOOLS IN THE ENVIRONMENT</Label><div>{tools.map(t=><span key={t}>{t}</span>)}</div></div>
  </section>
  <section className="education-section"><div className="section-rail"><Label>04 / FOUNDATION</Label><span>Learning is part of the work</span></div><div className="education-content"><div><h2>Curiosity has<br/><em>a curriculum.</em></h2><p>Bachelor of Computer Applications</p><b>Mahatma Gandhi University</b><span>St. Joseph’s Academy of Higher Education & Research</span></div><div className="education-date">2022<br/><i>—</i><br/>2025</div></div></section>
  <section className="contact-section" id="contact"><div className="contact-top"><Label>05 / OPEN CHANNEL</Label><span>HYDERABAD, INDIA · AVAILABLE FOR CONVERSATION</span></div><h2>Have a good<br/><em>problem?</em></h2><div className="contact-bottom"><p>Opportunities, collaborations or a problem worth thinking through — I’d like to hear about it.</p><div><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><Linkedin/> LINKEDIN <ArrowUpRight/></a><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github/> GITHUB <ArrowUpRight/></a></div></div><footer><a className="wordmark" href="#top">P<span>/</span>B</a><span>© PARTHIV BINISH 2026</span><span>BUILT WITH CURIOSITY, KEPT IN MOTION.</span><a href="#top">BACK TO THE BEGINNING ↑</a></footer></section>
 </main>
}