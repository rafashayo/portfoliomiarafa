import { Reveal, SectionHead, asset } from '../lib.jsx';
import { rafa } from '../data.js';

export default function RafaSobre() {
  return (
    <section className="r-sec" id="rafa-sobre" aria-labelledby="rafa-sobre-t">
      <div className="wrap">
        <SectionHead num="02" title="Sobre mí" comment="// un poco de mí" id="rafa-sobre-t" />
        <Reveal base="r-chat">
          {rafa.chat.map((m, i) => {
            const avatar = m.me
              ? <span className="r-av"><img src={asset('rafa/rafa.png')} alt="Rafa" /></span>
              : <span className="r-av">RS</span>;
            const bubble = <div className="r-bub">{m.lines.map((t) => <p key={t}>{t}</p>)}</div>;
            return (
              <div key={i} className={`r-msg${m.me ? ' me' : ''}`}>
                {m.me ? <>{bubble}{avatar}</> : <>{avatar}{bubble}</>}
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
