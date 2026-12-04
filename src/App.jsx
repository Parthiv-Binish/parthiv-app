import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ArrowDown, ArrowUpRight, ArrowLeft, ArrowRight, Github, Linkedin, Menu, X, MoveUpRight, Orbit, Activity, Layers3, Radio, Command } from 'lucide-react';

const projects = [
  { id:'01', name:'VALO Community', type:'COMMUNITY / PLATFORM', year:'2025', desc:'A place to discover Kick and YouTube streamers, built around the people who make live communities worth returning to.', stack:['React','FastAPI','Supabase'], url:'https://github.com/Parthiv-Binish/valo-community', glyph:'V', tone:'violet', note:'LIVE CULTURE' },
  { id:'02', name:'Face Detection', type:'COMPUTER VISION', year:'2024', desc:'A real-time computer vision experiment exploring face detection through Python and OpenCV.', stack:['Python','OpenCV'], url:'https://github.com/Parthiv-Binish/Face-Detection', glyph:'◉', tone:'blue', note:'MACHINE PERCEPTION' },
  { id:'03', name:'Utharam Browser', type:'DESKTOP SOFTWARE', year:'2024', desc:'A desktop browser experiment: a small exploration of how a familiar digital doorway can be made from scratch.', stack:['Python'], url:'https://github.com/Parthiv-Binish/Utharam-Browser-PyBrowser-', glyph:'↗', tone:'orange', note:'PERSONAL SOFTWARE' },
  { id:'04', name:'Chirackal Ayurveda Hospital & Pharmacy', type:'DIGITAL TRANSFORMATION / CASE STUDY', year:'2026', desc:'A client discovery and planning study for digitising paper-based hospital and pharmacy operations, from outpatient workflows to prescription-linked and retail dispensing.', stack:['Business discovery','Workflow design','Privacy & access planning'], url:'https://github.com/Parthiv-Binish/Chirackal-Ayurveda-Hospital-Pharmacy-', glyph:'✳', tone:'paper', note:'CARE SYSTEMS' },
  { id:'05', name:'GreenGrid Solar Platform', type:'SOLAR OPERATIONS / CASE STUDY', year:'2026', desc:'A feasibility and solution-design study for a connected solar operations platform covering enquiries, project delivery, finance, service workflows and future device monitoring.', stack:['React + TypeScript','FastAPI','PostgreSQL','IoT architecture'], url:'https://github.com/Parthiv-Binish/Kerala-Solar', glyph:'⌁', tone:'blue', note:'ENERGY SYSTEMS' }
];

const platforms = ['ThousandEyes','Cisco DNA Center','Cisco vManage','Datadog','Nagios Core','ServiceNow','Liebert SiteScan Web','EcoStruxure IT DCE','Infoblox'];
const capabilities = [
  ['01','Code & interfaces','C · C++ · JavaScript · Python · PHP · HTML · CSS · React'],
  ['02','Backend & frameworks','Node.js · NestJS · FastAPI · Django · Flutter · MERN'],
  ['03','Data & tooling','MySQL · MongoDB · PostgreSQL · Supabase · Redis · Git'],
  ['04','Systems & security','Linux administration · Cybersecurity fundamentals · Cyber Security Analytics']
];

function Terrain({ compact=false }) {
  const mount = useRef(null);
  useEffect(() => {
    const host = mount.current;
    if (!host) return;
    let renderer, raf, geometry, material, points, mesh, resize;
    const pointer = new THREE.Vector2(0,0);
    const target = new THREE.Vector2(0,0);
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
      camera.position.set(0, 2.6, 10.8);
      renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      host.appendChild(renderer.domElement);
      const count = compact ? 2800 : 6200;
      const positions = new Float32Array(count*3);
      const colors = new Float32Array(count*3);
      const seeds = new Float32Array(count);
      for(let i=0;i<count;i++){
        const x=(Math.random()-.5)*17;
        const z=(Math.random()-.5)*15;
        positions[i*3]=x; positions[i*3+1]=0; positions[i*3+2]=z;
        seeds[i]=Math.random()*Math.PI*2;
        const c = new THREE.Color().setHSL(.63 + Math.random()*.12, .62, .55 + Math.random()*.18);
        colors[i*3]=c.r; colors[i*3+1]=c.g; colors[i*3+2]=c.b;
      }
      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
      geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
      material = new THREE.PointsMaterial({ size:compact?.022:.028, vertexColors:true, transparent:true, opacity:.9, sizeAttenuation:true, depthWrite:false });
      points = new THREE.Points(geometry,material);
      scene.add(points);
      const core = new THREE.Group();
      const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(1.18,.018,220,8,2,5),new THREE.MeshBasicMaterial({color:0xff6848,transparent:true,opacity:.95}));
      knot.rotation.set(.6,.1,.2);
      core.add(knot);
      const inner = new THREE.Mesh(new THREE.IcosahedronGeometry(.8,2),new THREE.MeshStandardMaterial({color:0x2938bd,metalness:.82,roughness:.2,wireframe:false}));
      core.add(inner);
      const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(1.08,1),new THREE.MeshBasicMaterial({color:0xabb2ff,wireframe:true,transparent:true,opacity:.36}));
      core.add(wire);
      core.position.set(1.4,.35,0);
      scene.add(core);
      scene.add(new THREE.AmbientLight(0xffffff,1.7));
      const light = new THREE.PointLight(0xff6848,35,12); light.position.set(3,3,3); scene.add(light);
      const blue = new THREE.PointLight(0x5464ff,42,16); blue.position.set(-3,1,-3); scene.add(blue);
      resize = () => { const w=host.clientWidth||innerWidth,h=host.clientHeight||innerHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); };
      resize(); window.addEventListener('resize',resize);
      const onMove=e=>{const r=host.getBoundingClientRect();target.x=((e.clientX-r.left)/r.width-.5)*2;target.y=-((e.clientY-r.top)/r.height-.5)*2;};
      host.addEventListener('pointermove',onMove);
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const pos=geometry.attributes.position;
      const tick=()=>{
        raf=requestAnimationFrame(tick);
        pointer.lerp(target,.035);
        const t=reduced?0:performance.now()*.00035;
        for(let i=0;i<count;i++){
          const x=positions[i*3], z=positions[i*3+2];
          const dx=x-pointer.x*4.2, dz=z+pointer.y*3.4;
          const influence=Math.exp(-(dx*dx+dz*dz)*.11);
          const wave=Math.sin(x*.7+t*3+seeds[i])*.16+Math.cos(z*.58-t*2)*.18;
          pos.array[i*3+1]=wave+influence*.72;
        }
        pos.needsUpdate=true;
        points.rotation.y=pointer.x*.035;
        core.rotation.x=.25+pointer.y*.22+t*.42;
        core.rotation.y=t*.72+pointer.x*.24;
        core.rotation.z=Math.sin(t)*.12;
        core.position.x=1.35+pointer.x*.25;
        renderer.render(scene,camera);
      };
      tick();
      return ()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);host.removeEventListener('pointermove',onMove);geometry.dispose();material.dispose();knot.geometry.dispose();knot.material.dispose();inner.geometry.dispose();inner.material.dispose();wire.geometry.dispose();wire.material.dispose();renderer.dispose();if(renderer.domElement.parentNode===host)host.removeChild(renderer.domElement);};
    } catch(e) { host.classList.add('terrain-failed'); }
  },[compact]);
  return <div className={compact?'terrain terrain-compact':'terrain'} ref={mount}><div className="terrain-fallback" /></div>;
}

function ProjectGlyph({project}) {
  return <div className={'project-glyph '+project.tone} aria-hidden="true">
    <div className="glyph-coordinate">{project.id} / FIELD NOTE</div>
    <span>{project.glyph}</span>
    <div className="glyph-ring ring-a"/><div className="glyph-ring ring-b"/>
    <div className="glyph-label">{project.note}</div>
  </div>;
}

export default function App(){
  const [active,setActive]=useState('home');
  const [menu,setMenu]=useState(false);
  const [expanded,setExpanded]=useState(null);
  useEffect(()=>{
    const ids=['home','work','about','systems','contact'];
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting)setActive(entry.target.id);});
    },{rootMargin:'-35% 0px -55% 0px'});
    ids.forEach(id=>{const el=document.getElementById(id);if(el)observer.observe(el);});
    return ()=>observer.disconnect();
  },[]);
  const jump=id=>{setMenu(false);document.getElementById(id)?.scrollIntoView({behavior:'smooth'});};
  return <main className="atlas" id="top">
    <header className="atlas-nav">
      <a href="#home" className="wordmark" onClick={e=>{e.preventDefault();jump('home')}}>P<span>/</span>B<sup>®</sup></a>
      <div className="nav-center"><span className="nav-pulse"/> INDEPENDENT DIGITAL TERRITORY <span className="nav-sep">—</span> EST. 2026</div>
      <nav className={menu?'nav-links nav-open':'nav-links'}>
        {[['home','Index'],['work','Artifacts'],['about','Profile'],['systems','Systems']].map(([id,label])=><a key={id} href={'#'+id} className={active===id?'active':''} onClick={e=>{e.preventDefault();jump(id)}}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={e=>{e.preventDefault();jump('contact')}}>Start a signal <MoveUpRight size={13}/></a>
      </nav>
      <button className="menu-toggle" onClick={()=>setMenu(!menu)} aria-label={menu?'Close navigation':'Open navigation'}>{menu?<X/>:<Menu/>}</button>
    </header>

    <section className="atlas-hero" id="home">
      <div className="hero-grid"/>
      <div className="hero-topline"><span>HYDERABAD, INDIA · 17.38° N / 78.48° E</span><span>PERSONAL ARCHIVE / VOL. 01</span></div>
      <div className="hero-copy">
        <div className="hero-overline"><span className="index-dot"/> ENGINEERING × CURIOSITY × CREATION</div>
        <h1>Making sense<br/>of <em>complexity.</em></h1>
        <div className="hero-subrow"><p>I’m Parthiv Binish — working where infrastructure, software and ideas overlap. I like systems that make sense, and making things that make people curious.</p><button className="discover-link" onClick={()=>jump('work')}>ENTER THE ARCHIVE <span><ArrowDown size={15}/></span></button></div>
      </div>
      <Terrain/>
      <div className="hero-coordinates"><span>FIG. 001 — A FIELD IN MOTION</span><span>MOVE YOUR POINTER TO DISTURB THE FIELD ↗</span><span>WEBGL / REAL-TIME</span></div>
      <div className="hero-side-index">PB—001 / SIGNAL & FORM</div>
    </section>

    <section className="ticker" aria-label="Areas of interest"><div className="ticker-track">{['NETWORK SYSTEMS','SOFTWARE','DIGITAL PRODUCTS','OBSERVABILITY','EXPERIMENTS','NETWORK SYSTEMS','SOFTWARE','DIGITAL PRODUCTS','OBSERVABILITY','EXPERIMENTS'].map((t,i)=><span key={i}>{t}<b>✳</b></span>)}</div></section>

    <section className="archive-section" id="work">
      <div className="section-rail"><span>01 / THE ARCHIVE</span><span>SELECTED ARTIFACTS · 2024—2026</span></div>
      <div className="archive-intro"><h2>Ideas made<br/><em>tangible.</em></h2><p>Experiments, tools and proposed systems. Each artifact is a different attempt to turn a question into something useful.</p></div>
      <div className="artifact-list">{projects.map((p,i)=><article className={'artifact '+(expanded===p.id?'artifact-expanded':'')} key={p.id}>
        <button className="artifact-main" onClick={()=>setExpanded(expanded===p.id?null:p.id)} aria-expanded={expanded===p.id}>
          <ProjectGlyph project={p}/>
          <div className="artifact-info"><div className="artifact-meta"><span>{p.id} / {p.type}</span><span>{p.year}</span></div><h3>{p.name}</h3><p>{p.desc}</p><div className="artifact-tags">{p.stack.map(s=><span key={s}>{s}</span>)}</div></div>
          <span className="artifact-open">{expanded===p.id?<X size={19}/>:<ArrowUpRight size={20}/>}</span>
        </button>
        {expanded===p.id&&<div className="artifact-detail"><span>FIELD NOTE / {p.note}</span><p>{p.desc}</p><a href={p.url} target="_blank" rel="noreferrer">OPEN SOURCE REPOSITORY <ArrowUpRight size={14}/></a></div>}
      </article>)}</div>
      <div className="archive-footer"><span>FIVE ENTRIES / MORE IN PROGRESS</span><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">THE FULL GITHUB ARCHIVE <ArrowUpRight size={14}/></a></div>
    </section>

    <section className="profile-section" id="about">
      <div className="section-rail"><span>02 / THE OPERATOR</span><span>PERSON / PRACTICE / POINT OF VIEW</span></div>
      <div className="profile-layout"><div className="profile-title"><span className="profile-stamp">A SHORT FIELD GUIDE</span><h2>Curious by<br/><em>default.</em></h2><div className="profile-orbit"><div className="orbit-core">PB</div><span>OBSERVE</span><span>QUESTION</span><span>MAKE</span></div></div>
        <div className="profile-copy"><p className="profile-lead">I move between keeping complex systems reliable and building new ones from a blank page.</p><p>My day-to-day work in enterprise network operations has taught me to look for patterns, communicate clearly and stay calm when systems matter. Outside that, I explore software, interfaces and practical ideas that solve real problems.</p><div className="principles">{[['01','Understand the system'],['02','Question the default'],['03','Build with intention']].map(([n,t])=><div key={n}><span>{n}</span><b>{t}</b><ArrowUpRight size={14}/></div>)}</div></div></div>
    </section>

    <section className="systems-section" id="systems">
      <div className="section-rail"><span>03 / THE INFRASTRUCTURE</span><span>PROFESSIONAL PRACTICE</span></div>
      <div className="systems-heading"><div><h2>Quietly keeping<br/><em>things connected.</em></h2><p>Infrastructure support engineer · Tata Consultancy Services</p></div><div className="systems-date"><span>08.2025</span><b>→</b><span>NOW</span></div></div>
      <div className="systems-card"><div className="systems-card-top"><span><i/> CURRENT ROLE / TMNA PROJECT</span><span>NETWORK OPERATIONS</span></div><div className="systems-body"><div><h3>Observe. Investigate.<br/>Restore.</h3><p>Monitoring network health, reviewing alerts and incidents, coordinating with site teams and ISPs/vendors, and supporting troubleshooting, escalation and service restoration for enterprise connectivity.</p></div><div className="systems-scope"><span>THE OPERATING ENVIRONMENT</span><div className="platform-cloud">{platforms.map((p,i)=><span key={p} style={{'--i':i}}>{p}</span>)}</div></div></div></div>
      <div className="toolkit-heading"><span>04 / THE TOOLKIT</span><span>AN EXPANDING SET OF TOOLS</span></div>
      <div className="toolkit">{capabilities.map(([n,t,d])=><div className="tool-row" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={16}/></div>)}</div>
    </section>

    <section className="education-section">
      <div className="section-rail"><span>05 / THE FOUNDATION</span><span>LEARNING LOG</span></div>
      <div className="education-layout"><div><span className="education-date">2022 — 2025</span><h2>Learning is<br/><em>never static.</em></h2></div><div className="education-record"><span>ACADEMIC RECORD / 001</span><h3>Bachelor of Computer Applications</h3><p>Mahatma Gandhi University</p><small>St. Joseph’s Academy of Higher Education & Research</small><div className="education-tag">CYBER SECURITY ANALYTICS (CCSA)</div></div></div>
    </section>

    <section className="contact-section" id="contact">
      <div className="contact-ornament"><Terrain compact/></div>
      <div className="section-rail"><span>06 / OPEN CHANNEL</span><span>IF YOU HAVE A GOOD QUESTION, SEND IT</span></div>
      <div className="contact-content"><span className="contact-kicker"><Radio size={14}/> CHANNEL OPEN</span><h2>Something<br/>worth <em>building?</em></h2><p>Opportunities, collaborations, ambitious ideas or a problem worth untangling — I’m listening.</p><div className="contact-actions"><a href="https://www.linkedin.com/in/parthiv-binish/" target="_blank" rel="noreferrer"><Linkedin size={16}/> CONNECT ON LINKEDIN <ArrowUpRight size={14}/></a><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github size={16}/> EXPLORE GITHUB <ArrowUpRight size={14}/></a></div></div>
      <footer className="atlas-footer"><a href="#home" onClick={e=>{e.preventDefault();jump('home')}}>P/B®</a><span>BUILT FROM CURIOSITY · INDIA · 2026</span><span>END OF CURRENT TRANSMISSION</span></footer>
    </section>
  </main>;
}
