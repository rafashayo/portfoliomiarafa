import RafaNav from './RafaNav.jsx';
import RafaHero from './RafaHero.jsx';
import RafaSobre from './RafaSobre.jsx';
import RafaEdu from './RafaEdu.jsx';
import RafaSkills from './RafaSkills.jsx';
import RafaProyectos from './RafaProyectos.jsx';
import RafaContacto from './RafaContacto.jsx';

export default function Rafa() {
  return (
    <div id="rafa">
      <RafaNav />
      <RafaHero />
      <RafaSobre />
      <RafaEdu />
      <RafaSkills />
      <RafaProyectos />
      <RafaContacto />
    </div>
  );
}
