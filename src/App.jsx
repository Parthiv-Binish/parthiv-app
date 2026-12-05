import { useEffect, useRef, useState } from 'react';
import { createServerRoom } from './scene/createServerRoom.js';

const ports = [
  { id: '01', label: 'SYSTEMS', progress: 0.12 },
  { id: '02', label: 'BUILDS', progress: 0.4 },
  { id: '03', label: 'IDEAS', progress: 0.68 },
  { id: '04', label: 'NOW', progress: 0.94 }
];

function ScenePoster() {
  return (
    <div className="scene-poster" aria-hidden="true">
      <div className="poster-rack poster-rack-left" />
      <div className="poster-rack poster-rack-right" />
      <div className="poster-floor" />
      <svg className="poster-cable" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        <path d="M730 930 C 760 760 620 700 710 560 S 830 360 690 220 S 740 70 760 -40" />
      </svg>
    </div>
  );
}

export default function App() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const [sceneReady, setSceneReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activePort, setActivePort] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && canvasRef.current) {
      try {
        sceneRef.current = createServerRoom(canvasRef.current);
        setSceneReady(true);
      } catch (error) {
        console.warn('3D scene unavailable; using the static scene poster.', error);
      }
    }

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!stageRef.current) return;
        const stage = stageRef.current;
        const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
        const next = Math.min(1, Math.max(0, (window.scrollY - stage.offsetTop) / travel));
        sceneRef.current?.setProgress(next);
        setProgress(next);

        let nearest = 0;
        ports.forEach((port, index) => {
          if (next >= port.progress - 0.045) nearest = index;
        });
        setActivePort(nearest);
      });
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  const jumpToPort = (port) => {
    if (!stageRef.current) return;
    const stage = stageRef.current;
    const travel = Math.max(1, stage.offsetHeight - window.innerHeight);
    const top = stage.offsetTop + travel * port.progress;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const heroOpacity = Math.max(0, 1 - progress * 5.1);
  const portOpacity = Math.min(1, Math.max(0, (progress - 0.08) * 6.5));

  return (
    <main className="portfolio-shell">
      <section className="experience-stage" ref={stageRef} aria-label="Parthiv — Cold Open">
        <div className="scene-pin">
          <ScenePoster />
          <canvas
            ref={canvasRef}
            className={`scene-canvas ${sceneReady ? 'is-ready' : ''}`}
            aria-hidden="true"
          />
          <div className="scene-vignette" aria-hidden="true" />

          <header className="topline">
            <a className="wordmark" href="#top" aria-label="Parthiv, beginning">
              <span className="wordmark-mark">P<span>.</span></span>
              <span className="wordmark-name">PARTHIV BINISH</span>
            </a>
            <span className="topline-status"><i /> INDEPENDENT BY DESIGN</span>
            <span className="topline-index">FIELD RECORD / 001</span>
          </header>

          <div className="hero-copy" id="top" style={{ opacity: heroOpacity }}>
            <p className="eyebrow"><span>01</span> — COLD OPEN</p>
            <h1>Parthiv<span className="hero-period">.</span></h1>
            <p className="hero-role">Developer <span>/</span> Systems thinker</p>
            <p className="hero-statement">
              I build it, <em>and I know</em><br />
              how to keep it running.
            </p>
            <div className="hero-location">
              <span>HYDERABAD, INDIA</span>
              <span className="location-rule" />
              <span>FROM IDUKKI, KERALA</span>
            </div>
          </div>

          <div className="follow-label" style={{ opacity: portOpacity }}>
            <span className="eyebrow">FOLLOW THE SIGNAL</span>
            <span className="follow-sub">A line through the work.</span>
          </div>

          <nav
            className="port-index"
            aria-label="Signal ports"
            style={{ opacity: portOpacity }}
          >
            <span className="port-index-heading">TRACE / 04 PORTS</span>
            {ports.map((port, index) => (
              <button
                className={`port-link ${activePort === index ? 'is-active' : ''}`}
                key={port.id}
                type="button"
                onClick={() => jumpToPort(port)}
                aria-pressed={activePort === index}
                aria-label={`Go to port ${port.id}: ${port.label}`}
              >
                <span className="port-number">{port.id}</span>
                <span className="port-name">{port.label}</span>
                <span className="port-indicator" />
              </button>
            ))}
          </nav>

          <div className="bottomline">
            <div className="scroll-cue" style={{ opacity: heroOpacity }}>
              <span className="scroll-cue-line" />
              <span>SCROLL TO TRACE THE SIGNAL</span>
            </div>
            <div className="scene-coordinate">
              <span>ROOM 01</span>
              <span>42° / 07°</span>
              <span className="coordinate-live">● LIVE FEED</span>
            </div>
            <div className="progress-readout">
              <span>PATH</span>
              <span>{String(Math.round(progress * 100)).padStart(2, '0')}%</span>
            </div>
          </div>
          <div className="cable-caption" style={{ opacity: portOpacity }}>
            <span className="cable-caption-dot" />
            <span>ONE SIGNAL. FOUR DIRECTIONS.</span>
          </div>
        </div>
      </section>

      <section className="prototype-end" aria-label="End of the first sequence">
        <div className="end-rule" />
        <p className="eyebrow">SEQUENCE 01 / COMPLETE</p>
        <h2>The signal<br /><em>continues.</em></h2>
        <div className="end-meta">
          <span>ACT 01 — COLD OPEN</span>
          <span>ACT 02 — FOLLOW THE CABLE</span>
          <span>ACT 03 — DEVELOP / NEXT</span>
        </div>
      </section>
    </main>
  );
}
