import { useState } from 'react';
import { ArrowUpRight, ArrowRight, Github, Menu, X } from 'lucide-react';

const projects = [
  { id:'01', name:'VALO Community', field:'COMMUNITY / PRODUCT', copy:'Exploring a digital space for shared interests, participation, and connection.', theme:'valo', stamp:'V', detail:'COMMUNITY' },
  { id:'02', name:'NetPulse', field:'NETWORKS / SYSTEMS', copy:'A dashboard concept focused on making network information easier to read and respond to.', theme:'netpulse', stamp:'NP', detail:'NETWORK STATUS' },
  { id:'03', name:'GreenGrid Solar', field:'WEB / SUSTAINABILITY', copy:'A web concept exploring how clean-energy information can be presented more clearly.', theme:'greengrid', stamp:'G', detail:'SOLAR / ENERGY' }
];

export default function App() {
  const [menu,setMenu] = useState(false);
  return <div className="portfolio">
    <aside className="profile">
      <div className="profile-top"><a className="monogram" href="#home">PB<span>®</span></a><span className="availability"><i/> AVAILABLE FOR CONVERSATIONS</span></div>
      <div className="profile-main" id="home">
        <p className="micro">HELLO, I'M</p>
        <h1>Parthiv<br/><span>Binish.</span></h1>
        <p className="role">Technology professional<br/>with a builder’s mindset.</p>
        <p className="bio">I’m interested in how technology works, how products come together, and how thoughtful design makes complex things feel simple.</p>
        <a className="profile-cta" href="#work">Explore selected work <ArrowRight size={16}/></a>
      </div>
      <div className="profile-bottom">
        <div className="profile-meta"><span>BASED IN</span><b>Hyderabad, India</b></div>
        <div className="profile-meta"><span>FOCUS</span><b>Technology · Product · Web</b></div>
        <div className="profile-links"><a href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a><a href="#contact">CONTACT <ArrowUpRight size={13}/></a></div>
        <span className="copyright">© 2026 PARTHIV BINISH</span>
      </div>
    </aside>

    <main className="content">
      <header className="content-header">
        <span className="header-index">PORTFOLIO <b>—</b> 2026</span>
        <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
        <nav className={menu?'content-nav open':'content-nav'}><a href="#work" onClick={()=>setMenu(false)}>Work <sup>01</sup></a><a href="#about" onClick={()=>setMenu(false)}>About <sup>02</sup></a><a href="#contact" onClick={()=>setMenu(false)}>Contact <sup>03</sup></a></nav>
      </header>

      <section className="work-area" id="work">
        <div className="section-heading"><div><span className="section-no">01 / SELECTED WORK</span><h2>Some things<br/>I’ve been making<span>.</span></h2></div><p>Projects and explorations<br/>across a few areas of interest.</p></div>
        <div className="work-stack">
          {projects.map(p=><article className="work-card" key={p.id}>
            <div className={'work-art '+p.theme}>
              <span className="art-index">{p.id} / FIELD NOTE</span>
              {p.theme==='valo'&&<><div className="valo-orbit"/><div className="valo-core">V<span>+</span></div><div className="valo-caption">FIND YOUR PEOPLE.</div></>}
              {p.theme==='netpulse'&&<><div className="pulse-top">LIVE SYSTEM / OVERVIEW</div><div className="pulse-line"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="pulse-data"><b>99.8<span>%</span></b><small>NETWORK HEALTH</small></div><div className="pulse-bottom">LATENCY <b>12 MS</b> &nbsp; UPTIME <b>30D</b></div></>}
              {p.theme==='greengrid'&&<><div className="sun-disc"/><div className="solar-panel"><i/><i/><i/><i/><i/><i/><i/><i/><i/></div><div className="green-word">POWER<br/>A BETTER<br/>TOMORROW.</div></>}
            </div>
            <div className="work-description"><div className="work-title-line"><span className="work-field">{p.field}</span><span className="work-id">{p.id}</span></div><h3>{p.name}</h3><p>{p.copy}</p><span className="work-type">{p.detail}</span></div>
          </article>)}
        </div>
        <div className="work-end"><span>END OF CURRENT INDEX</span><span>MORE TO COME ↘</span></div>
      </section>

      <section className="about-area" id="about">
        <div className="section-no">02 / A LITTLE CONTEXT</div>
        <div className="about-layout"><h2>From keeping<br/>systems running<br/>to <em>building what’s next.</em></h2><div className="about-text"><p className="about-lead">My perspective comes from both sides of technology: the systems people rely on, and the products they interact with.</p><p>In network operations at Tata Consultancy Services, I’ve developed an appreciation for reliability, careful observation, and clear communication. Alongside that experience, I build and explore ideas across web and product design.</p><p>I hold a Bachelor of Computer Applications and continue to learn by making, experimenting, and improving the details.</p><div className="timeline"><div><span>EDUCATION</span><b>Bachelor of Computer Applications</b></div><div><span>EXPERIENCE</span><b>Tata Consultancy Services · Network Operations</b></div><div><span>INTERESTS</span><b>Product thinking, frontend, systems</b></div></div></div></div>
      </section>

      <section className="contact-area" id="contact">
        <span className="section-no">03 / GET IN TOUCH</span>
        <div className="contact-layout"><h2>Have a good<br/>problem?</h2><div><p>I’m open to interesting conversations, collaborative ideas, and opportunities to keep building.</p><a className="contact-link" href="https://github.com/Parthiv-Binish" target="_blank" rel="noreferrer">Connect on GitHub <ArrowUpRight size={18}/></a></div></div>
        <footer className="content-footer"><span>PARTHIV BINISH / PERSONAL PORTFOLIO</span><a href="#home">BACK TO TOP ↑</a></footer>
      </section>
    </main>
  </div>;
}