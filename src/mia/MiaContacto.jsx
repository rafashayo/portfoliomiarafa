import { Reveal, CopyEmail, ExtLink, asset } from '../lib.jsx';
import { mia } from '../data.js';

export default function MiaContacto() {
  return (
    <section className="m-contact" id="mia-contacto" aria-labelledby="mia-contact-t">
      <div className="wrap">
        <div className="grid">
          <div>
            <Reveal as="h2" id="mia-contact-t">¿Tenés<br />una idea?</Reveal>
            <Reveal as="p" className="te" delay={1}>
              {'Te leo.'.split('').map((c, i) => <span key={i}>{c === ' ' ? ' ' : c}</span>)}
            </Reveal>
          </div>
          <ul>
            <Reveal as="li"><CopyEmail email={mia.email}>Email<small>{mia.email}</small></CopyEmail></Reveal>
            <Reveal as="li" delay={1}><ExtLink href={mia.linkedin}>LinkedIn<small>{mia.name}</small></ExtLink></Reveal>
            <Reveal as="li" delay={2}><ExtLink href={mia.instagram.href}>Instagram<small>{mia.instagram.label}</small></ExtLink></Reveal>
          </ul>
        </div>
        <p className="m-foot">{mia.name} · Portfolio</p>
      </div>
      <img className="spark twinkle" src={asset('mia/contact-star.svg')} alt="" />
    </section>
  );
}
