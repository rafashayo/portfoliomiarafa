import { Reveal, Spot, SectionHead, asset } from '../lib.jsx';
import { rafa } from '../data.js';

function Preview({ preview }) {
  if (preview.type === 'window') {
    return (
      <div className="r-win">
        <div className="wbar"><i /><i /><i /></div>
        <img src={asset(preview.img)} alt={preview.alt} />
      </div>
    );
  }
  return <img className="kin" src={asset(preview.img)} alt={preview.alt} />;
}

export default function RafaProyectos() {
  return (
    <section className="r-sec" id="rafa-proy" aria-labelledby="rafa-proy-t">
      <div className="wrap">
        <SectionHead num="05" title="Mis proyectos" comment="// proyectos seleccionados" id="rafa-proy-t" />
        <div className="r-projs">
          {rafa.projects.map((p, i) => (
            <Reveal key={p.id} as={Spot} className="r-pcard" delay={i || undefined}>
              <div className="top"><img src={asset(p.icon)} alt="" /><h3>{p.title}</h3><span className="n">{p.num}</span></div>
              <p className="sub">{p.sub}</p>
              <div className="r-prev"><Preview preview={p.preview} /></div>
              <p className="desc">{p.text}</p>
              <p className="apt"><img src={asset('rafa/icon-aporte.svg')} alt="" />{p.role}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
