import { Reveal, asset } from '../lib.jsx';
import { mia } from '../data.js';

const photoClass = { maq: 'ph-maq', coc: 'ph-coc', dib: 'ph-dib' };

const sparks = [
  { src: 'mia/world-s1.svg', style: { left: '34%', top: 327, width: 66 }, cls: '' },
  { src: 'mia/world-s2.svg', style: { left: '65.3%', top: 400, width: 43 }, cls: 't2' },
  { src: 'mia/world-s3.svg', style: { right: 81, bottom: 21, width: 59 }, cls: 't3' },
  { src: 'mia/world-s4.svg', style: { left: 82, bottom: 42, width: 38 }, cls: '' },
];

export default function MiaMundo() {
  return (
    <section className="m-world" aria-labelledby="mia-world-t">
      <div className="m-ghost2" aria-hidden="true">CREAR<br />CREAR</div>
      <div className="wrap">
        <Reveal as="h2" id="mia-world-t">También me encontrás por acá.</Reveal>
        <div className="m-items">
          {mia.world.map((w, i) => (
            <Reveal key={w.id} className="m-item" delay={i || undefined}>
              <div className="pic">
                {w.ring && <img className="ring" src={asset('mia/cocina-ring.svg')} alt="" />}
                <img className={`ph ${photoClass[w.id]}`} src={asset(w.img)} alt={w.alt} />
              </div>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
      {sparks.map((s) => (
        <img key={s.src} className={`spark twinkle ${s.cls}`} src={asset(s.src)} alt="" style={s.style} />
      ))}
    </section>
  );
}
