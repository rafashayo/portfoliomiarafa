import { Reveal, SectionHead, CopyEmail, ExtLink } from '../lib.jsx';
import { rafa } from '../data.js';

const Arrow = () => <span className="ar">↗</span>;

export default function RafaContacto() {
  return (
    <section className="r-sec r-contact" id="rafa-contacto" aria-labelledby="rafa-contact-t">
      <div className="wrap">
        <SectionHead num="06" title="Contacto" comment="// sigamos en contacto" id="rafa-contact-t" />
        <Reveal as="h2" className="big">¿Tenés una idea?</Reveal>
        <Reveal as="p" className="lead" delay={1}>Me gustaría conocerla. Compartamos ideas y veamos qué podemos crear.</Reveal>
        <Reveal as="a" className="tagl" href="#rafa-contacto" delay={2}>&lt; hablemos /&gt;</Reveal>
        <Reveal className="r-links" delay={3}>
          <CopyEmail email={rafa.email} message={`// email copiado: ${rafa.email}`} title={rafa.email}>email <Arrow /></CopyEmail>
          <ExtLink href={rafa.linkedin}>linkedin <Arrow /></ExtLink>
          <ExtLink href={rafa.github}>github <Arrow /></ExtLink>
        </Reveal>
        <p className="r-foot">RAFAEL SHAYO / PORTFOLIO</p>
      </div>
    </section>
  );
}
