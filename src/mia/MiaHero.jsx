import { useEffect, useRef, useState } from 'react';
import { asset, prefersReducedMotion } from '../lib.jsx';
import { mia } from '../data.js';

function RotatingRole({ words }) {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    let t;
    const id = setInterval(() => {
      setOut(true);
      t = setTimeout(() => { setI((n) => (n + 1) % words.length); setOut(false); }, 250);
    }, 2600);
    return () => { clearInterval(id); clearTimeout(t); };
  }, [words.length]);
  return <span className={`rot${out ? ' out' : ''}`}>{words[i]}</span>;
}

export default function MiaHero() {
  const stage = useRef(null);

  useEffect(() => {
    const el = stage.current;
    if (!el || prefersReducedMotion() || !window.matchMedia('(pointer:fine)').matches) return;
    const layers = [...el.querySelectorAll('[data-depth]')];
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5;
      const dy = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach((l) => { const d = +l.dataset.depth; l.style.transform = `translate(${dx * d}px, ${dy * d}px)`; });
    };
    const reset = () => layers.forEach((l) => { l.style.transform = ''; });
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', reset);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', reset); };
  }, []);

  return (
    <section className="m-hero" id="mia-inicio" aria-label="Portada de Mia">
      <div className="m-stage" ref={stage}>
        <header className="m-nav">
          <a className="m-brand" href="#mia-inicio">
            <img src={asset('mia/star-logo.svg')} alt="" width="35" height="35" />{mia.name}
          </a>
          <nav className="m-links" aria-label="Secciones de Mia">
            <a href="#mia-sobre">Sobre mí</a>
            <a href="#mia-resumen">Recorrido</a>
            <a href="#mia-proyectos">Proyectos</a>
            <a className="m-cta" href="#mia-contacto">Hablemos</a>
          </nav>
        </header>
        <div className="m-frame" data-depth="6" />
        <div className="m-photo" data-depth="6"><img src={asset('mia/hero-photo.png')} alt="Mia German en un balcón" /></div>
        <h1 className="m-portfolio">PORTFOLIO</h1>
        <div className="m-folio f1" data-depth="-10" aria-hidden="true">FOLIO</div>
        <div className="m-folio f2" data-depth="-16" aria-hidden="true">FOLIO</div>
        <div className="m-folio f3" data-depth="-22" aria-hidden="true">FOLIO</div>
        <div className="m-mask" />
        <p className="m-info">{mia.name}<br /><RotatingRole words={mia.roles} /><br />{mia.city}</p>
        <img className="m-star s1 twinkle" data-depth="14" src={asset('mia/star-big.svg')} alt="" width="66" height="66" />
        <img className="m-star s2 twinkle t2" data-depth="20" src={asset('mia/star-small.svg')} alt="" width="43" height="43" />
        <img className="m-star s3 twinkle t3" data-depth="12" src={asset('mia/star-small.svg')} alt="" width="43" height="43" />
      </div>
    </section>
  );
}
