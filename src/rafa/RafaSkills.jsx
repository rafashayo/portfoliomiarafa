import { Fragment } from 'react';
import { Reveal, Spot, SectionHead, asset } from '../lib.jsx';
import { rafa } from '../data.js';

const Str = ({ v }) => <span className="s">"{v}"</span>;

function Value({ v }) {
  if (!Array.isArray(v)) return <Str v={v} />;
  return <>[{v.map((x, i) => <Fragment key={x}>{i > 0 && ', '}<Str v={x} /></Fragment>)}]</>;
}

export default function RafaSkills() {
  const rows = rafa.skills;
  const lines = [
    <><span className="k">const</span> habilidades = {'{'}</>,
    ...rows.map(([k, v], i) => <>  {k}: <Value v={v} />{i < rows.length - 1 ? ',' : ''}</>),
    <>{'};'}</>,
  ];
  return (
    <section className="r-sec" id="rafa-skills" aria-labelledby="rafa-skills-t">
      <div className="wrap">
        <SectionHead num="04" title="Habilidades técnicas" comment="// herramientas para crear" id="rafa-skills-t" />
        <div className="r-skills">
          <Reveal as={Spot} base="r-editor">
            <div className="bar"><span className="dots"><i /><i /><i /></span><span>skills.js</span></div>
            <ol>
              {lines.map((l, i) => <li key={i} style={{ transitionDelay: `${i * 90}ms` }}>{l}</li>)}
            </ol>
          </Reveal>
          <Reveal className="r-photo" delay={1}>
            <img className="grid" src={asset('rafa/grid.svg')} alt="" />
            <img className="halo" src={asset('rafa/halo.svg')} alt="" width="345" height="345" />
            <img className="me" src={asset('rafa/rafa.png')} alt="Retrato de Rafael Shayo" />
            <span className="sym a">&lt;/&gt;</span>
            <span className="sym b">{'{ }'}</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
