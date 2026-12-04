import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { ArrowUpRight, ArrowRight, Github, Linkedin, Code2, MonitorCog, Database, Shield, Network, Layers3, Terminal, Globe2 } from 'lucide-react';

const projects = [
 {n:'01',name:'VALO Community',kind:'WEB PLATFORM',year:'2025',desc:'A community platform for discovering Kick and YouTube streamers.',stack:['React','FastAPI','Supabase'],href:'https://github.com/Parthiv-Binish/valo-community',visual:'valo',label:'LIVE COMMUNITY'},
 {n:'02',name:'Face Detection',kind:'COMPUTER VISION',year:'2024',desc:'A Python and OpenCV project exploring real-time face detection.',stack:['Python','OpenCV'],href:'https://github.com/Parthiv-Binish/Face-Detection',visual:'vision',label:'COMPUTER VISION'},
 {n:'03',name:'Utharam Browser',kind:'DESKTOP SOFTWARE',year:'2024',desc:'A desktop browser experiment built with Python.',stack:['Python'],href:'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-',visual:'browser',label:'DESKTOP / PYTHON'},
 {n:'04',name:'Chirackal Ayurveda Hospital & Pharmacy',kind:'DIGITAL TRANSFORMATION / CASE STUDY',year:'2026',desc:'A client discovery and planning study for digitising paper-based hospital and pharmacy operations, from outpatient workflows to prescription-linked and retail dispensing.',stack:['Business discovery','Workflow design','Privacy & access planning'],href:'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-',visual:'clinic',label:'CLIENT STUDY · PLANNING'},
 {n:'05',name:'GreenGrid Solar Platform',kind:'SOLAR OPERATIONS / CASE STUDY',year:'2026',desc:'A feasibility and solution-design study for a connected solar operations platform covering enquiries, project delivery, finance, service workflows and future device monitoring.',stack:['React + TypeScript','FastAPI','PostgreSQL','IoT architecture'],href:'https://github.com/Parthiv-Binish/Kerala-Solar',visual:'solar',label:'SOLUTION DESIGN · PROPOSED'}
];
const tools=[['ThousandEyes','Network assurance'],['Cisco DNA Center','Network management'],['Cisco vManage','SD-WAN management'],['Datadog','Observability'],['Nagios Core','Infrastructure monitoring'],['ServiceNow','IT service management'],['Liebert SiteScan Web','Data centre monitoring'],['EcoStruxure IT DCE','Data centre infrastructure'],['Infoblox','DNS · DHCP · IPAM']];
const skillGroups=[
 {icon:Code2,title:'Programming & frontend',items:'C · C++ · JavaScript · Python · PHP · HTML · CSS · React'},
 {icon:MonitorCog,title:'Backend & frameworks',items:'Node.js · NestJS · FastAPI · Django · Flutter · MERN stack'},
 {icon:Database,title:'Databases & developer tools',items:'MySQL · MongoDB · PostgreSQL · Supabase · Redis · Git · VS Code · Android Studio'},
 {icon:Shield,title:'Systems & security',items:'Linux administration · Cybersecurity fundamentals · Cyber Security Analytics'}
];
const steps=[['01','Understand','Start with the problem, the people and the context.'],['02','Explore','Connect ideas across systems, software and experience.'],['03','Build','Turn a clear direction into something useful and real.']];
function External({href,children,className=''}){return <a className={className} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={15}/></a>}
function ProjectVisual({type}){return <div className={'project-art '+type}>
 {type==='valo'&&<><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="valo-window"><div className="window-bar"><i/><i/><i/><span>valo / discover</span></div><div className="valo-title">Find your<br/><em>community.</em></div><div className="stream-row"><b>V</b><span/><span/><span/></div><div className="stream-row second"><b>▶</b><span/><span/><span/></div></div><span className="art-index">VC / 001</span></>}
 {type==='vision'&&<><div className="scan-grid"/><div className="face-frame"><i/><i/><i/><i/><div className="face-oval"/></div><div className="scan-line"/><span className="vision-label">DETECTION / ACTIVE</span><span className="art-index">CV / 002</span></>}
 {type==='browser'&&<><div className="browser-window"><div className="window-bar"><i/><i/><i/><span>utharam://home</span></div><div className="browser-mark">U<span>.</span></div><div className="browser-lines"><i/><i/><i/></div><div className="browser-search">Search or enter address <ArrowUpRight size={12}/></div></div><span className="art-index">UB / 003</span></>}
 {type==='clinic'&&<><div className="clinic-sheet"><span>CHIRACKAL / CARE SYSTEMS</span><div className="clinic-cross">+</div><div className="clinic-lines"><i/><i/><i/><i/></div><div className="clinic-record"><b>OP</b><span>CONSULTATION<br/>PHARMACY</span></div></div><span className="art-index">CA / 004</span></>}
 {type==='solar'&&<><div className="solar-grid"/><div className="solar-sun"/><div className="solar-panel"><i/><i/><i/><i/><i/><i/></div><div className="solar-readout"><span>ENERGY / SYSTEMS</span><b>GREEN<br/>GRID</b><small>DESIGN STUDY</small></div><span className="art-index">GS / 005</span></>}
 </div>}

function ScrollMonogram(){
 const host = useRef(null);
 useEffect(()=>{
  const root=host.current;
  if(!root) return;
  let renderer,frame,observer;
  try{
   const scene=new THREE.Scene();
   const camera=new THREE.PerspectiveCamera(34,1,.1,100);
   camera.position.set(0,0,9.5);
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
   renderer.setClearColor(0x000000,0);
   renderer.outputColorSpace=THREE.SRGBColorSpace;
   renderer.toneMapping=THREE.ACESFilmicToneMapping;
   renderer.toneMappingExposure=1.25;
   renderer.domElement.setAttribute('aria-hidden','true');
   root.appendChild(renderer.domElement);
   const shape=new THREE.Shape();
   shape.moveTo(-1.35,-2.25); shape.lineTo(-1.35,2.25); shape.lineTo(.35,2.25);
   shape.bezierCurveTo(1.72,2.25,2.28,1.56,2.28,.52);
   shape.bezierCurveTo(2.28,-.52,1.72,-1.18,.35,-1.18);
   shape.lineTo(-.28,-1.18); shape.lineTo(-.28,-2.25); shape.closePath();
   const hole=new THREE.Path();
   hole.moveTo(.18,-.28); hole.lineTo(.18,1.28); hole.lineTo(.48,1.28);
   hole.bezierCurveTo(1.12,1.28,1.35,.98,1.35,.5);
   hole.bezierCurveTo(1.35,.02,1.12,-.28,.48,-.28); hole.closePath();
   shape.holes.push(hole);
   const geometry=new THREE.ExtrudeGeometry(shape,{depth:.62,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.09,bevelThickness:.09,curveSegments:24});
   geometry.center();
   const material=new THREE.MeshStandardMaterial({color:0xf04b32,metalness:.32,roughness:.26});
   const letter=new THREE.Mesh(geometry,material);
   scene.add(letter);
   scene.add(new THREE.HemisphereLight(0xfff1df,0x27232a,2.1));
   const key=new THREE.DirectionalLight(0xffffff,4.2); key.position.set(-3,5,7); scene.add(key);
   const rim=new THREE.PointLight(0xff8b68,30,18); rim.position.set(4,-2,4); scene.add(rim);
   const fill=new THREE.PointLight(0x8796ff,18,16); fill.position.set(-4,-1,-3); scene.add(fill);
   const resize=()=>{
    const w=root.clientWidth||window.innerWidth,h=root.clientHeight||window.innerHeight;
    renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix();
   };
   resize(); window.addEventListener('resize',resize);
   let progress=0,target=0;
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   const onScroll=()=>{
    const rect=root.getBoundingClientRect();
    target=reduced?0:THREE.MathUtils.clamp(-rect.top/(rect.height-window.innerHeight),0,1);
   };
   window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
   const tick=()=>{
    frame=requestAnimationFrame(tick);
    progress += (target-progress)*.085;
    const p=progress;
    letter.rotation.set(.12+Math.sin(p*Math.PI)*.28,-.32+p*1.85,.08+Math.sin(p*Math.PI*2)*.06);
    letter.position.x=-.12+Math.sin(p*Math.PI)*.72;
    letter.position.y=(p-.5)*1.05;
    const s=1+Math.sin(p*Math.PI)*.12; letter.scale.setScalar(s);
    renderer.render(scene,camera);
   };
   tick();
   return ()=>{
    cancelAnimationFrame(frame); window.removeEventListener('resize',resize); window.removeEventListener('scroll',onScroll);
    geometry.dispose(); material.dispose(); renderer.dispose();
    if(renderer.domElement.parentNode===root) root.removeChild(renderer.domElement);
   };
  }catch(e){ root.classList.add('webgl-fallback'); }
 },[]);
 return <section className="scroll-monogram" aria-label="Scroll-driven 3D Parthiv monogram">
  <div className="monogram-sticky">
   <div className="monogram-copy"><span>SCROLL STUDY / 001</span><h2>A little<br/>more <em>dimension.</em></h2><p>Systems thinker. Curious builder. Always in motion.</p></div>
   <div className="monogram-stage" ref={host}><div className="monogram-fallback">P</div></div>
   <div className="monogram-foot"><span>PARTHIV BINISH®</span><span>KEEP SCROLLING TO TURN THE FORM ↓</span><span>3D / WEBGL</span></div>
  </div>
 </section>;
}

export default function App(){
 useEffect(()=>{
  const targets = document.querySelectorAll('.intro-band, .aero-section-head, .aero-project, .approach-top, .approach-steps article, .experience-card, .skill-card, .education-detail, .aero-contact > h2');
  targets.forEach((el,index)=>{ el.classList.add('motion-ready'); el.style.setProperty('--motion-delay', (index % 4) * 90 + 'ms'); });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { targets.forEach(el=>el.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver(entries=>{
   entries.forEach(entry=>{ if(entry.isIntersecting){ entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
  },{threshold:0.14,rootMargin:'0px 0px -35px 0px'});
  targets.forEach(el=>observer.observe(el));
  return ()=>observer.disconnect();
 },[]);
 return <main className="resume-site" id="top">
 <header className="nav"><a className="brand" href="#top">PB<span>®</span></a><div className="nav-role">ENGINEERING / SYSTEMS / IDEAS</div><nav><a href="#work">Work</a><a href="#about">About</a><a href="#experience">Experience</a></nav><a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a></header>
 <section className="aero-hero"><div className="hero-kicker"><span className="live-dot"/> INDEPENDENTLY CURIOUS · PROFESSIONALLY TECHNICAL</div><h1>Hey, I’m Parthiv.<br/>I make <em>technology</em><br/>work for people<span className="hero-period">.</span></h1><div className="hero-bottom"><p>Network operations by day, building things by curiosity. I’m interested in the space where reliable systems meet thoughtful software.</p><a href="#work" className="round-link">Explore my work <span><ArrowDownIcon/></span></a></div><div className="hero-note"><span>BASED IN HYDERABAD, INDIA</span><span>SCROLL TO EXPLORE ↓</span><span>AVAILABLE FOR GOOD CONVERSATIONS</span></div></section>
 <ScrollMonogram/>
 <section className="intro-band"><div className="intro-label">A LITTLE BIT<br/>ABOUT MY WORK</div><div className="intro-copy">I work across <strong>enterprise network operations</strong> and <strong>software development</strong> — bringing a practical mindset to complex systems, and a curious one to the things I build.</div></section>
 <section className="work-section aero-work" id="work"><div className="aero-section-head"><div><span className="eyebrow">01 / SELECTED WORK</span><h2>Things I’ve<br/><em>put into the world.</em></h2></div><p>Small collection of experiments and builds. Every project includes a direct link to its source code.</p></div><div className="aero-project-grid">{projects.map(p=><article className={'aero-project '+p.visual} key={p.n}><a className="project-visual-link" href={p.href} target="_blank" rel="noreferrer" aria-label={'Open '+p.name+' source code'}><ProjectVisual type={p.visual}/></a><div className="aero-project-meta"><span>{p.n} / {p.kind}</span><span>{p.year}</span></div><div className="aero-project-title"><h3>{p.name}</h3><a href={p.href} target="_blank" rel="noreferrer" aria-label={'View '+p.name+' on GitHub'}><Github size={17}/><ArrowUpRight size={14}/></a></div><p>{p.desc}</p><div className="project-tags">{p.stack.map(t=><span key={t}>{t}</span>)}</div></article>)}</div><div className="all-code"><span>MORE CODE, MORE EXPERIMENTS</span><External href="https://github.com/Parthiv-Binish">Explore GitHub</External></div></section>
 <section className="approach-section" id="about"><div className="approach-top"><span className="eyebrow">02 / MY APPROACH</span><h2>Curiosity first.<br/><em>Clarity always.</em></h2><p>I like understanding how things work before deciding how they should work better.</p></div><div className="approach-steps">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}<ArrowUpRight size={17}/></h3><p>{d}</p></article>)}</div></section>
 <section className="experience-section aero-experience" id="experience"><div className="aero-section-head"><div><span className="eyebrow">03 / PROFESSIONAL EXPERIENCE</span><h2>Learning from<br/><em>real-world systems.</em></h2></div><p>Enterprise infrastructure teaches you to think clearly, communicate well and stay calm when things matter.</p></div><article className="experience-card"><div className="exp-top"><span>08.2025 — PRESENT</span><span className="exp-current"><i/> CURRENT ROLE</span></div><div className="exp-content"><div><h3>Tata Consultancy Services</h3><h4>Infrastructure Support Engineer · Network Operations · TMNA Project</h4><p>Monitor network health, review alerts and incidents, coordinate with site teams and ISPs/vendors, and support troubleshooting, escalation and service restoration for enterprise connectivity.</p></div><div className="exp-side"><span>THE EVERYDAY</span><b>Observe.<br/>Investigate.<br/>Restore.</b></div></div><div className="tools-panel"><div className="tools-heading"><span>PLATFORMS & TECHNOLOGIES</span><span>TOOLS USED IN THE ENVIRONMENT</span></div><div className="tools-grid">{tools.map(([name,type])=><div className="tool-item" key={name}><b>{name}</b><small>{type}</small></div>)}</div></div></article></section>
 <section className="skills-section" id="skills"><div className="aero-section-head"><div><span className="eyebrow">04 / TOOLKIT</span><h2>Comfortable across<br/><em>the stack.</em></h2></div><p>A growing toolkit across software, data, infrastructure and security fundamentals.</p></div><div className="skills-grid">{skillGroups.map(({icon:Icon,title,items})=><article className="skill-card" key={title}><Icon size={19}/><h3>{title}</h3><p>{items}</p></article>)}</div></section>
 <section className="education-section"><div><span className="eyebrow">05 / LEARNING</span><h2>Built on a<br/><em>curious foundation.</em></h2></div><div className="education-detail"><span>2022 — 2025</span><h3>Bachelor of Computer Applications</h3><p>Mahatma Gandhi University</p><small>St. Joseph’s Academy of Higher Education & Research</small><div className="education-cert">CYBER SECURITY ANALYTICS (CCSA)</div></div></section>
 <section className="contact-section aero-contact" id="contact"><span className="eyebrow">06 / CONTACT</span><h2>Have something<br/>interesting in <em>mind?</em></h2><div className="contact-bottom"><p>For opportunities, collaborations, or a problem worth exploring — I’d be glad to hear from you.</p><div className="contact-links"><External href="https://www.linkedin.com/in/parthiv-binish/" className="contact-button"><Linkedin size={16}/> LinkedIn</External><External href="https://github.com/Parthiv-Binish" className="contact-button secondary-contact"><Github size={16}/> GitHub</External></div></div><footer><span>PARTHIV BINISH © 2026</span><span>MADE WITH CURIOSITY IN INDIA</span><a href="#top">BACK TO TOP ↑</a></footer></section>
 </main>}
function ArrowDownIcon(){return <ArrowRight size={16}/>}
