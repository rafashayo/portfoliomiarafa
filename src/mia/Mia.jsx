import MiaHero from './MiaHero.jsx';
import MiaAbout from './MiaAbout.jsx';
import MiaResumen from './MiaResumen.jsx';
import MiaProyectos from './MiaProyectos.jsx';
import MiaMadrija from './MiaMadrija.jsx';
import MiaMundo from './MiaMundo.jsx';
import MiaContacto from './MiaContacto.jsx';

export default function Mia() {
  return (
    <div id="mia">
      <MiaHero />
      <MiaAbout />
      <MiaResumen />
      <MiaProyectos />
      <MiaMadrija />
      <MiaMundo />
      <MiaContacto />
    </div>
  );
}
