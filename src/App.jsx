import { useEffect, useRef, useState } from 'react';

const PHOTO = 'https://images.pexels.com/photos/30865511/pexels-photo-30865511.jpeg?cs=srgb&dl=pexels-rhys-abel-2233101-30865511.jpg&fm=jpg';
const NAV = [{ n:'00',label:'HOME',href:'#home' },{ n:'01',label:'WORK',href:'#work' },{ n:'02',label:'ABOUT',href:'#about' },{ n:'03',label:'CONTACT',href:'#contact' }];
const PROJECTS = [
  { n:'01',name:'CHIRACKAL',kind:'DIGITAL EXPERIENCE',desc:'A considered digital presence shaped around place, identity and a clear story.',tags:['WEB','UI / UX'],mark:'CH.',style:'one' },
  { n:'02',name:'KERALA SOLAR',kind:'BRAND & WEB',desc:'A confident platform bringing a renewable-energy story into focus.',tags:['WEB','UI / UX'],mark:'KS.',style:'two' },
  { n:'03',name:'AERUKART',kind:'E-COMMERCE',desc:'An exploration of expressive motion, product storytelling and digital commerce.',tags:['WEB','INTERACTION'],mark:'AK.',style:'three' }
];

function Brand(){return <a className="brand" href="#home" aria-label="Parthiv home"><b>P<span>.</span></b><strong>PARTHIV<span>.APP</span></strong></a>}

function Intro({finish}){
  const [progress,setProgress]=useState(0);
  const done=useRef(false);
  useEffect(()=>{
    let frame;
    const start=performance.now();
    const tick=(now)=>{
      const value=Math.min(100,Math.floor((now-start)/39));
      setProgress(value);
      if(value===100&&!done.current){done.current=true;window.setTimeout(finish,450)}
      else if(value<100)frame=requestAnimationFrame(tick);
    };
    frame=requestAnimationFrame(tick);
    return ()=>cancelAnimationFrame(frame);
  },[finish]);
  return <div className="intro" role="status">
    <img className="intro-photo" src={PHOTO} alt=""/>
    <div className="intro-shade"/><div className="grain"/>
    <div className="intro-top"><Brand/><span>AN INDEPENDENT DIGITAL WORLD</span><span>IND / 001</span></div>
    <div className="intro-title"><small>THE WORLD IS YOURS TO EXPLORE</small><h1>PARTHIV<span>.</span></h1><p>DEVELOPER <i/> BUILDER <i/> CREATOR</p></div>
    <div className="intro-bottom"><span>◉ &nbsp; PREPARING YOUR EXPERIENCE</span><div className="load-track"><i style={{width:progress+'%'}}/></div><b>{String(progress).padStart(2,'0')}%</b><button onClick={finish}>SKIP INTRO ↗</button></div>
    <small className="intro-index">P / 001 — EST. MMXXVI</small>
  </div>
}

function Menu({open,close}){
  return <div className={'menu '+(open?'menu-open':'')} aria-hidden={!open}><button className="menu-backdrop" onClick={close} tabIndex={open?0:-1}/><nav className="menu-panel"><div className="menu-head">SELECT DESTINATION<button onClick={close}>CLOSE ×</button></div>{NAV.map(x=><a key={x.n} href={x.href} onClick={close}><small>{x.n}</small><strong>{x.label}</strong><i>↗</i></a>)}<footer>PARTHIV.APP <span>AN OPEN WORLD / A PERSONAL POINT OF VIEW</span></footer></nav></div>
}

export default function App(){
  const [intro,setIntro]=useState(true);
  const [menu,setMenu]=useState(false);
  const [active,setActive]=useState('home');
  const [filter,setFilter]=useState('ALL');
  const finish=()=>setIntro(false);
  const projects=filter==='ALL'?PROJECTS:PROJECTS.filter(p=>p.tags.includes(filter));
  useEffect(()=>{
    const nodes=NAV.map(x=>document.querySelector(x.href)).filter(Boolean);
    const observer=new IntersectionObserver(entries=>{
      const current=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(current)setActive(current.target.id);
    },{rootMargin:'-25% 0px -55% 0px',threshold:[0,.2,.5]});
    nodes.forEach(n=>observer.observe(n));
    return ()=>observer.disconnect();
  },[]);
  return <div className="site">
    <header className="header"><Brand/><div className="header-note"><i/> INDEPENDENT CREATIVE DEVELOPER <span>·</span> INDIA</div><div className="header-right"><a href="#contact">AVAILABLE FOR SELECT PROJECTS ↗</a><button onClick={()=>setMenu(true)}>MENU <b><i/><i/></b></button></div></header>
    <main>
      <section className="hero" id="home">
        <img className="hero-photo" src={PHOTO} alt="Sunset-lit city street"/>
        <div className="hero-shade"/><div className="grain"/><div className="hero-border"/>
        <div className="coordinates">17° 11' N <i/> 78° 32' E</div>
        <div className="hero-copy"><small className="eyebrow">A PERSONAL DIGITAL UNIVERSE</small><p className="pretitle">DESIGNING WHAT COMES NEXT.</p><h1>MAKE<br/>SOME<span>THING</span><br/><em>MATTER.</em></h1><div className="hero-bottom"><p>I’m Parthiv — a developer and digital creator building thoughtful experiences at the intersection of design, technology and imagination.</p><a className="circle-link" href="#work">EXPLORE<br/>THE WORK <b>↓</b></a></div></div>
        <div className="hero-stamp"><small>PERSONAL FILE</small><strong>THE<br/>CREATOR</strong><span>PARTHIV · INDIA</span><p>01 <i>/ 04</i></p></div>
        <div className="scroll-cue">SCROLL TO EXPLORE <i/></div><div className="hero-code">P / 001 <span>—</span> THE ARRIVAL</div>
      </section>
      <section className="work section-pad" id="work">
        <div className="section-head"><div><small className="eyebrow">SELECTED TRANSMISSIONS</small><h2>THE <em>WORK.</em></h2></div><p>A selection of digital places, products and experiences made with intent.</p></div>
        <div className="work-toolbar"><span>FIELD LOG / 2025—26</span><div>{['ALL','WEB','UI / UX'].map(f=><button key={f} className={filter===f?'chosen':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
        <div className="project-grid">{projects.map(p=><article className={'project project-'+p.style} key={p.n}><div className="project-art"><div><span>PROJECT / {p.n}</span><span>2026</span></div><strong>{p.mark}</strong><footer><span>{p.kind}</span><b>↗</b></footer></div><div className="project-info"><div><h3>{p.name}</h3><p>{p.desc}</p></div><small>{p.n}</small></div><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div>
        <div className="work-foot"><span>MORE IN THE PIPELINE</span><span>GOOD WORK IS NEVER FINISHED <b>✳</b></span></div>
      </section>
      <section className="about" id="about">
        <div className="about-image"><img src={PHOTO} alt="Warm urban scene at sunset"/><div className="about-image-shade"/><span>CURIOUS BY DEFAULT / BUILT WITH INTENT</span><b>NO<br/>SHORTCUTS <i>✳</i></b><small>FIELD NOTE 002</small></div>
        <div className="about-copy"><small className="eyebrow">THE PERSON BEHIND THE PIXELS</small><h2>MORE THAN<br/>JUST <em>CODE.</em></h2><p className="lead">I like turning ambitious ideas into clear, useful and memorable digital experiences.</p><p className="body-copy">From the first sketch to the final interaction, I care about the details people feel — the rhythm, the response, the little moments that make a product worth exploring.</p><div className="capabilities"><p><i>01</i> DESIGN THINKING</p><p><i>02</i> FRONTEND DEVELOPMENT</p><p><i>03</i> INTERACTIVE EXPERIENCES</p></div><a className="text-link" href="#contact">LET'S MAKE SOMETHING ↗</a></div>
      </section>
      <section className="contact section-pad" id="contact"><div className="contact-top"><small className="eyebrow">OPEN CHANNEL</small><span>END OF TRANSMISSION / 004</span></div><div className="orbit"><i/></div><h2>GOT A GOOD<br/><em>STORY?</em></h2><div className="contact-bottom"><p>Have an idea that deserves more than a template? Let's give it a world of its own.</p><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">CONNECT ON GITHUB <b>↗</b></a></div></section>
    </main>
    <footer className="footer"><Brand/><span>DESIGNED & BUILT WITH INTENT.</span><div><a href="#home">BACK TO TOP ↑</a><span>© 2026 PARTHIV</span></div></footer>
    <nav className="quick-nav" aria-label="Section navigation">{NAV.map(x=><a key={x.n} className={active===x.href.slice(1)?'active':''} href={x.href}><small>{x.n}</small>{x.label}</a>)}</nav>
    <Menu open={menu} close={()=>setMenu(false)}/>
    {intro&&<Intro finish={finish}/>}
  </div>
}