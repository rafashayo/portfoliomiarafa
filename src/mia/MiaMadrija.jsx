import { Reveal, asset } from '../lib.jsx';

export default function MiaMadrija() {
  return (
    <section className="m-mad" aria-labelledby="mia-mad-t">
      <div className="wrap">
        <div>
          <Reveal as="h2" id="mia-mad-t">Mi otra forma<br />de crear.</Reveal>
          <Reveal as="h3" delay={1}>Soy madrijá</Reveal>
          <Reveal as="p" className="lead" delay={1}>Educadora no formal en el club CISSAB.</Reveal>
          <Reveal as="p" className="body" delay={2}>Durante la semana me junto con mis compañeros para planificar actividades, juegos y distintas propuestas para nuestros alumnos.</Reveal>
          <Reveal className="m-exp" delay={3}><span>Con <b>2</b> años de experiencia.</span></Reveal>
        </div>
        <Reveal className="m-mcluster" delay={2}>
          <div className="mc-r1" /><div className="mc-r2" /><div className="mc-r3" />
          <img className="mc-photo" src={asset('mia/cissab.png')} alt="Mia con sus alumnos del club CISSAB" width="430" height="430" />
          <img className="mc-s1 twinkle" src={asset('mia/madrija-s1.svg')} alt="" />
          <img className="mc-s2 twinkle t2" src={asset('mia/madrija-s2.svg')} alt="" />
          <span className="mc-tag">CISSAB</span>
          <img className="mc-s3 twinkle t3" src={asset('mia/madrija-s3.svg')} alt="" />
        </Reveal>
      </div>
      <img className="big-star twinkle" src={asset('mia/madrija-star.svg')} alt="" width="65" height="65" />
    </section>
  );
}
