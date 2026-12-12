import { Reveal, CopyEmail, asset } from '../lib.jsx';
import { mia } from '../data.js';

export default function MiaAbout() {
  return (
    <section className="m-about" id="mia-sobre" aria-labelledby="mia-hola">
      <a className="m-scroll" href="#mia-resumen" aria-label="Seguí bajando"><span>Seguí<br />bajando</span></a>
      <p className="m-sig"><span>✦</span> {mia.name}</p>
      <div className="wrap">
        <div className="m-about-text">
          <Reveal as="h2" id="mia-hola">Hola,<br />¡soy Mia!</Reveal>
          <Reveal as="p" delay={1}>Estoy en 5.º año de secundaria en ORT Argentina, en la especialidad de Tecnologías de la Información y la Comunicación (TIC).</Reveal>
          <Reveal as="p" delay={2}>Me gusta combinar tecnología, diseño y organización para transformar ideas en proyectos.</Reveal>
        </div>

        <Reveal className="m-cluster-wrap" delay={2}>
          <div className="m-cluster">
            <div className="c-bg" />
            <img className="c-ell" src={asset('mia/about-ellipse.svg')} alt="" width="315" height="315" />
            <img className="c-photo" src={asset('mia/about-photo.png')} alt="Retrato de Mia German" />
            <span className="c-tag t1">Estudiante TIC</span>
            <span className="c-tag t2">Buenos Aires</span>
          </div>
          <div className="m-card">
            <h3>Contacto</h3>
            <ul>
              <li><img src={asset('mia/icon-location.svg')} alt="" />{mia.city}</li>
              <li><img src={asset('mia/icon-email.svg')} alt="" /><CopyEmail email={mia.email}>Email · {mia.email}</CopyEmail></li>
              <li><img src={asset('mia/icon-phone.svg')} alt="" /><a href={mia.phone.href}>Teléfono · {mia.phone.label}</a></li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
