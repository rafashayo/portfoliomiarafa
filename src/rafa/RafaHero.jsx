import { useEffect, useRef, useState } from 'react';
import { asset, useInView, useToast, prefersReducedMotion } from '../lib.jsx';

const lines = [
  { lt: '<', steps: 16, content: <>Hola, soy <span className="b">Rafa</span>!<span className="g">&gt;</span></> },
  { lt: '<', steps: 21, content: <span className="b">Programo y desarrollo</span> },
  { lt: '', steps: 21, content: <>ideas que funcionan.<span className="g">&gt;</span><span className="caret" /></> },
];
const STEP_MS = 55;

function AlwaysTrue() {
  const toast = useToast();
  const [value, setValue] = useState('true');
  const [flash, setFlash] = useState(false);
  const onClick = () => {
    setValue('false'); setFlash(false);
    setTimeout(() => { setValue('true'); setFlash(true); toast('// siempre true'); }, 380);
  };
  return <span className={`t${flash ? ' flash' : ''}`} title="Probá cambiarlo" onClick={onClick} onAnimationEnd={() => setFlash(false)}>{value}</span>;
}

export default function RafaHero() {
  const linesRef = useRef(null);
  const typing = useInView(linesRef, { threshold: 0.3 });
  const glow = useRef(null);
  const hero = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia('(pointer:fine)').matches) return;
    const el = hero.current;
    const move = (e) => {
      glow.current.style.transform = `translate(${(e.clientX / window.innerWidth - 0.5) * 40}px, ${(e.clientY / window.innerHeight - 0.5) * 40}px)`;
    };
    el.addEventListener('pointermove', move);
    return () => el.removeEventListener('pointermove', move);
  }, []);

  let delay = 0;
  return (
    <section className="r-hero" id="rafa-inicio" aria-label="Portada de Rafa" ref={hero}>
      <img className="glow" ref={glow} src={asset('rafa/hero-ellipse.svg')} alt="" width="720" height="720" />
      <div className="wrap">
        <div className="r-top">
          <span className="r-logo">rafa.js<span className="cur" /></span>
          <span className="tag">PORTFOLIO / RAFAEL SHAYO</span>
        </div>
        <h1 className="r-lines" ref={linesRef}>
          {lines.map((l, i) => {
            const dur = l.steps * STEP_MS;
            const style = { '--steps': l.steps, '--dur': `${dur}ms`, animationDelay: `${delay}ms` };
            delay += dur + 180;
            return (
              <span className="r-line" key={i}>
                <span className="n">0{i + 1}</span>
                <span className="lt">{l.lt}</span>
                <span className={`tx${typing ? ' go' : ''}`} style={style}>{l.content}</span>
              </span>
            );
          })}
        </h1>
        <div className="r-code">
          <div className="file">rafa.js</div>
          <pre>
            <i>01</i><span className="k">const rafa = {'{'}</span>{'\n'}
            <i>02</i><span className="s">  curiosidad: <AlwaysTrue />, ganasDeCrear: <AlwaysTrue /></span>{'\n'}
            <i>03</i><span className="k">{'};'}</span>
          </pre>
        </div>
        <p className="r-meta">● JavaScript &nbsp; / &nbsp; UTF-8 &nbsp; / &nbsp; Rafael Shayo</p>
      </div>
    </section>
  );
}
