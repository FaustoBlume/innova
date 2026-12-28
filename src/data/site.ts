// Todo el contenido editable del sitio vive acá.
// Cambiá los textos marcados con "TODO" por tus datos reales.

export const site = {
  brand: 'Innova',
  owner: 'Fausto Blume',
  tagline: 'Software, datos y automatización a medida',
  description:
    'Desarrollo aplicaciones web, de escritorio y móviles, análisis de datos, automatizaciones de procesos con N8N y UiPath, configuración de redes en Linux y construcción de sistemas completos para tu negocio.',
  location: 'Rosario, Santa Fe · Argentina · Trabajo remoto',
  contact: {
    email: 'dia.blume.fausto@gmail.com',
    whatsapp: '5493364520700', // con código de país, sin + ni espacios
    linkedin: 'https://www.linkedin.com/in/fausto-galo-blume',
    github: 'https://github.com/FaustoBlume',
    // Si creás un formulario en Formspree (o un webhook de N8N), pegá la URL acá.
    // Si queda vacío, el formulario abre el mail del visitante con el mensaje armado.
    formEndpoint: 'https://formspree.io/f/xjyrlwld',
  },
};

export const services = [
  {
    icon: 'web',
    title: 'Aplicaciones web y de escritorio',
    text: 'Herramientas a medida para tu negocio: paneles de gestión, sistemas de turnos, inventarios y más.',
    tags: ['JavaScript', 'Node.js', 'Electron'],
  },
  {
    icon: 'mobile',
    title: 'Apps móviles',
    text: 'Aplicaciones para Android e iOS, simples de usar y conectadas a tus datos.',
    tags: ['Android', 'iOS', 'Multiplataforma'],
  },
  {
    icon: 'data',
    title: 'Análisis de datos',
    text: 'Convierto tus planillas y bases de datos en reportes y tableros claros para decidir mejor.',
    tags: ['Excel', 'SQL', 'Python', 'Dashboards'],
  },
  {
    icon: 'automation',
    title: 'Automatizaciones N8N y UiPath',
    text: 'Elimino tareas repetitivas: integraciones entre sistemas, bots de procesos (RPA) y flujos automáticos.',
    tags: ['N8N', 'UiPath', 'APIs', 'RPA'],
  },
  {
    icon: 'network',
    title: 'Redes y servidores Linux',
    text: 'Configuración de redes, servidores, firewalls, VPN y servicios en Linux, estables y seguros.',
    tags: ['Linux', 'Redes', 'VPN', 'Firewall'],
  },
  {
    icon: 'system',
    title: 'Sistemas completos',
    text: 'Del análisis a la puesta en producción: backend, base de datos, frontend y soporte.',
    tags: ['Full stack', 'Bases de datos', 'Deploy'],
  },
];

export const projects = [
  {
    title: 'FastMatch',
    text: 'Sistema de reservas de canchas de fútbol: turnos online, panel de administración, avisos por correo y copias de seguridad.',
    tags: ['Node.js', 'Express', 'Sistema completo'],
    link: '', // TODO: link a la demo o al repo
  },
  {
    title: 'Buscador de departamentos',
    text: 'Herramienta que reúne y filtra avisos de alquiler para encontrar opciones más rápido.', // TODO: ajustá la descripción
    tags: ['Automatización', 'Datos'],
    link: '',
  },
  {
    title: 'Tu próximo proyecto',
    text: '¿Tenés una idea o un proceso que te quita tiempo? Contame y lo convertimos en una solución.',
    tags: ['Consultá sin compromiso'],
    link: '#contacto',
  },
];

export const steps = [
  { title: 'Charla inicial', text: 'Entiendo tu necesidad y te propongo la mejor solución.' },
  { title: 'Presupuesto', text: 'Alcance, plazos y costo claros, sin sorpresas.' },
  { title: 'Desarrollo', text: 'Avances frecuentes para que veas el progreso y opines.' },
  { title: 'Entrega y soporte', text: 'Puesta en marcha, capacitación y acompañamiento.' },
];

export const technologies = [
  'JavaScript', 'Node.js', 'Astro', 'Python', 'SQL', 'N8N', 'UiPath', 'Linux', 'Git', 'Docker',
];
