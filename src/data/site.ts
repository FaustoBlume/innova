// Todo el contenido editable del sitio vive acá.
// Cambiá los textos marcados con "TODO" por tus datos reales.

import type { ImageMetadata } from 'astro';
import fastmatchImg from '../assets/proyectos/fastmatch.png';
import buscadorImg from '../assets/proyectos/buscador.png';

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

type Project = {
  title: string;
  kind: string;
  text: string;
  features: string[];
  tags: string[];
  image?: ImageMetadata;
  imageAlt?: string;
  link?: string;
  linkLabel?: string;
};

export const projects: Project[] = [
  {
    title: 'FastMatch',
    kind: 'Sistema completo',
    text: 'Plataforma de reservas de canchas de fútbol 5, 7 y 11. Los jugadores reservan en dos minutos y se suman a partidos donde falta gente; el complejo administra todo desde su propio panel.',
    features: [
      'Reservas online, lista de espera y partidos abiertos',
      'Panel del complejo: canchas, horarios, turnos fijos y estadísticas',
      'App instalable en el celular, avisos por mail y copias de seguridad automáticas',
    ],
    tags: ['Node.js', 'Express', 'SQLite', 'PWA'],
    image: fastmatchImg,
    imageAlt: 'Pantalla de inicio de FastMatch: "Tu próximo partido empieza acá"',
    link: '', // TODO: link a la demo cuando esté publicada
  },
  {
    title: 'Buscador de departamentos',
    kind: 'Automatización y datos',
    text: 'Recolecta automáticamente los avisos de venta de 8 portales e inmobiliarias, une los duplicados y arma un ranking con puntaje según precio por m², rentabilidad estimada, zona y características.',
    features: [
      '292 avisos analizados de Mercado Libre, Argenprop e inmobiliarias locales',
      'Rentabilidad estimada con alquileres reales y el dólar del día',
      'Ranking interactivo en el navegador y exportación a Excel',
    ],
    tags: ['Python', 'Web scraping', 'Análisis de datos'],
    image: buscadorImg,
    imageAlt: 'Ranking de departamentos con puntaje, precio por m² y rentabilidad',
  },
  {
    title: 'Tu próximo proyecto',
    kind: 'Consultá sin compromiso',
    text: '¿Tenés una idea o un proceso que te quita tiempo? Contame y lo convertimos en una solución a medida.',
    features: [],
    tags: [],
    link: '#contacto',
    linkLabel: 'Contame tu idea',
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
