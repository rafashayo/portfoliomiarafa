import { useEffect, useRef } from 'react';
import { Reveal, asset, prefersReducedMotion } from '../lib.jsx';
import { mia } from '../data.js';

export default function MiaResumen() {
  const section = useRef(null);
  const ghost = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const onScroll = () => {
      const p = section.current.getBoundingClientRect().top / window.innerHeight;
      [...ghost.current.children].forEach((g, i) => { g.style.transform = `translateX(${p * (i % 2 ? -40 : 40)}px)`; });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="m-res" id="mia-resumen" aria-label="Resumen de Mia" ref={section}>
      <div className="m-res-ghost" aria-hidden="true" ref={ghost}><div>RESUMEN</div><div>RESUMEN</div><div>RESUMEN</div></div>
      <div className="wrap">
        <div className="m-res-left">
          <Reveal as="h2">Educación</Reveal>
          <Reveal as="ol" base="m-timeline">
            {mia.education.map((e) => (
              <li key={e.place}>
                <img src={asset('mia/timeline-star.svg')} alt="" />
                <span className="k">{e.when}</span>
                <span className="v"><b>{e.place}</b><span>{e.detail}</span></span>
              </li>
            ))}
          </Reveal>
          <Reveal className="m-lang" delay={2}>
            <h2>Idiomas</h2>
            <div className="pills">{mia.languages.map((l) => <span key={l}>{l}</span>)}</div>
          </Reveal>
        </div>
        <div className="m-res-right">
          <Reveal as="h2">Habilidades técnicas</Reveal>
          <Reveal as="p" delay={1}>{mia.skillsText}</Reveal>
          <Reveal className="m-chips" delay={2}>{mia.skills.map((s) => <span key={s}>{s}</span>)}</Reveal>
        </div>
      </div>
    </section>
  );
}
