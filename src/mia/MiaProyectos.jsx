import { Fragment } from 'react';
import { Reveal, asset } from '../lib.jsx';
import { mia } from '../data.js';

function ProjectCard({ p }) {
  const image = <div className="m-pimg"><img src={asset(p.img)} alt={p.alt} /></div>;
  const desc = (
    <div className="m-pdesc">
      <span className="m-badge">{p.badge}</span>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      <p className="role">{p.roleTitle}<br />{p.role}</p>
    </div>
  );
  const imageFirst = p.id === 'tennis';
  return (
    <Reveal as="article" className={`m-pcard ${p.id}`}>
      {imageFirst ? <>{image}{desc}</> : <>{desc}{image}</>}
    </Reveal>
  );
}

const sparks = [
  [
    { src: 'mia/proj-accent.svg', style: { right: 154, marginTop: 4, width: 36 }, cls: '' },
    { src: 'mia/proj-sparkle1.svg', style: { right: 80, marginTop: -10, width: 64, rotate: '-12deg' }, cls: 't2' },
  ],
  [{ src: 'mia/proj-sparkle2.svg', style: { right: 84, marginTop: -28, width: 48, rotate: '-12deg' }, cls: 't3' }],
];

export default function MiaProyectos() {
  return (
    <section className="m-proj" id="mia-proyectos" aria-labelledby="mia-proy-t">
      <div className="wrap">
        <div className="m-proj-head">
          <Reveal as="h2" id="mia-proy-t">Proyectos</Reveal>
          <Reveal as="p" delay={1}>Ideas que se convierten en experiencias.</Reveal>
          <img className="twinkle" src={asset('mia/proj-star.svg')} alt="" width="44" height="44" />
        </div>
        {mia.projects.map((p, i) => (
          <Fragment key={p.id}>
            <ProjectCard p={p} />
            {(sparks[i] || []).map((s) => (
              <img key={s.src} className={`spark twinkle ${s.cls}`} src={asset(s.src)} alt="" style={s.style} />
            ))}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
