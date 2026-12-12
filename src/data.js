export const mia = {
  name: 'Mia German',
  email: 'miagerman2008@gmail.com',
  phone: { label: '11 6533 3227', href: 'tel:+5491165333227' },
  city: 'Buenos Aires, Argentina',
  linkedin: null,
  instagram: { label: '@miagerman', href: 'https://www.instagram.com/miagerman/' },
  roles: ['Estudiante TIC', 'Diseño & tecnología', 'Project Manager', 'Madrijá en CISSAB'],

  education: [
    { when: 'PRIMARIA', place: 'Wolfsohn', detail: 'Educación primaria.' },
    { when: 'ACTUALMENTE', place: 'ORT Argentina', detail: '5.º año · Especialidad TIC.' },
    { when: 'PRÓXIMO PASO', place: 'Di Tella', detail: 'El año que viene: Ingeniería Industrial.' },
  ],
  languages: ['Español', 'Inglés'],
  skillsText:
    'Durante estos últimos tres años de secundaria, en la especialidad TIC, aprendí sobre programación, desarrollo web, diseño de interfaces y bases de datos. Pude poner en práctica estos conocimientos creando proyectos con distintas herramientas y tecnologías.',
  skills: ['Figma', 'React', 'JavaScript', 'HTML', 'CSS', 'Supabase'],

  projects: [
    {
      id: 'tennis',
      badge: '4.º AÑO · 2025',
      title: 'Tennis VR',
      text: 'Un juego de tenis en realidad virtual para entrar a la cancha y vivir una experiencia inmersiva.',
      roleTitle: 'Mi aporte',
      role: 'Diseño 3D en Blender: elementos visuales y escenario del juego.',
      img: 'mia/tennis.png',
      alt: 'Persona jugando Tennis VR con un visor de realidad virtual',
    },
    {
      id: 'kinetix',
      badge: '5.º AÑO · 2026',
      title: 'Kinetix',
      text: 'Kinetix es una plataforma de rehabilitación que usa inteligencia artificial y la cámara para medir el equilibrio y los movimientos en tiempo real. Incluye juegos para adultos mayores y un panel donde el kinesiólogo sigue su progreso.',
      roleTitle: 'Mi rol',
      role: 'Diseño y Project Manager.',
      img: 'mia/kinetix.png',
      alt: 'Stand de Kinetix con pantallas del juego',
    },
  ],

  world: [
    { id: 'maq', title: 'Maquetas', text: 'Me encanta crear maquetas. Participé en el concurso de AMIA por la Vida y recibí una mención especial.', img: 'mia/maqueta.png', alt: 'Maqueta de una cocina en miniatura' },
    { id: 'coc', title: 'Cocinando', text: 'Disfruto probar recetas y compartir algo rico con las personas que quiero.', img: 'mia/cocinando.png', alt: 'Postre casero con helado', ring: true },
    { id: 'dib', title: 'Dibujando', text: 'Dibujar me ayuda a desconectar y expresarme a través de colores y formas.', img: 'mia/dibujando.png', alt: 'Dibujo de flores en un jarrón con puntos de color' },
  ],
};

export const rafa = {
  name: 'Rafael Shayo',
  email: 'rafashayo39@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rafashayo/',
  github: 'https://github.com/rafashayo',

  chat: [
    { me: false, lines: ['Soy Rafael Shayo. Soy curioso y me gusta entender cómo funcionan las cosas.', 'Siempre encuentro algo nuevo por descubrir.'] },
    { me: true, lines: ['Me encanta viajar y me apasionan los aviones desde chico, gracias al entusiasmo de mi papá, mi tío y mi abuelo.'] },
    { me: false, lines: ['Disfruto explorar ideas, probar cosas nuevas y aprender en el proceso.'] },
  ],

  education: [
    { label: '01 / PRIMARIA', place: 'Jean Mermoz', detail: 'Primaria en el Liceo Francés Jean Mermoz.' },
    { label: '02 / SECUNDARIA', place: 'ORT · TIC', detail: 'Secundaria en Tecnologías de la Información y la Comunicación.' },
    { label: '03 / PRÓXIMO PASO', place: 'ITBA', detail: 'Voy a estudiar Ingeniería Informática.' },
  ],

  skills: [
    ['lenguaje', 'JavaScript'],
    ['backend', ['Node.js', 'Express']],
    ['baseDeDatos', ['Supabase', 'SQL']],
    ['versiones', ['Git', 'GitHub']],
    ['herramientas', ['Sublime Text', 'Postman']],
  ],

  projects: [
    {
      id: 'kinetix',
      num: '01',
      icon: 'rafa/icon-kinetix.svg',
      title: 'Kinetix',
      sub: 'Rehabilitación a través del juego',
      text: 'Juegos de equilibrio para adultos mayores. Surf y Flamingo detectan los movimientos y los convierten en una experiencia lúdica.',
      role: 'Mi aporte · Programación y backend',
      preview: { type: 'screens', img: 'rafa/kinetix-screens.png', alt: 'Pantallas de los juegos Surf y Flamingo de Kinetix' },
    },
    {
      id: 'squeaky',
      num: '02',
      icon: 'rafa/icon-squeaky.svg',
      title: 'Squeaky',
      sub: 'Aprender a programar jugando',
      text: 'Una app para aprender programación con actividades y desafíos, con una propuesta inspirada en Duolingo.',
      role: 'Mi aporte · Programación y backend',
      preview: { type: 'window', img: 'rafa/squeaky.png', alt: 'Pantalla de SqueakyJS: Aprendé a programar JavaScript' },
    },
  ],
};

export const rafaSections = [
  { id: 'rafa-inicio', label: 'Inicio', icon: 'rafa/nav-home.svg' },
  { id: 'rafa-sobre', label: 'Sobre mí', icon: 'rafa/nav-idea.svg' },
  { id: 'rafa-edu', label: 'Mi educación', icon: 'rafa/nav-edu.svg' },
  { id: 'rafa-skills', label: 'Habilidades técnicas', icon: 'rafa/nav-code.svg' },
  { id: 'rafa-proy', label: 'Mis proyectos', icon: 'rafa/nav-projects.svg' },
  { id: 'rafa-contacto', label: 'Contacto', icon: 'rafa/nav-contact.svg' },
];
