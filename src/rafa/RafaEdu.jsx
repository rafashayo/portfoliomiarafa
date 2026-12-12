import { Reveal, Spot, SectionHead, asset } from '../lib.jsx';
import { rafa } from '../data.js';

export default function RafaEdu() {
  return (
    <section className="r-sec" id="rafa-edu" aria-labelledby="rafa-edu-t">
      <div className="wrap">
        <SectionHead num="03" title="Mi educación" comment="// mi recorrido" id="rafa-edu-t" />
        <div className="r-edu">
          {rafa.education.map((e, i) => (
            <Reveal key={e.place} as={Spot} className="r-ecard" delay={i || undefined}>
              <div className="lab">{e.label}<img src={asset('rafa/icon-edu.svg')} alt="" /></div>
              <h3>{e.place}</h3>
              <p>{e.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
