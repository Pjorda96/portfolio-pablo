import type { CaseStudyContent } from '../types';
import { meta } from './meta';

/*
 * Case study approved by the Píxel y Papel partners: qualitative, Pablo as
 * co-founder and technical lead of a four-partner project, never as sole
 * owner. No figures and no screenshots yet: add them only if the partners
 * provide them. A la Carta has not launched: say so, link only its public page
 * and never name or link a restaurant's menu (see docs/CONTENIDO.md).
 */
export const casePixelYPapel: CaseStudyContent = {
  meta: {
    title: 'Píxel y Papel: caso de estudio · Pablo Jordá',
    description:
      'Webs de boda en producción desde 2024 y cartas digitales en camino. Cómo construyo los productos de Píxel y Papel como cofundador y responsable técnico.',
  },
  hero: {
    kicker: 'Caso de estudio',
    title: 'Píxel y Papel',
    lead: 'Un estudio digital de cuatro socios en el que soy cofundador y responsable técnico. Hacemos webs de boda, en producción desde 2024, y preparamos cartas digitales para restaurantes.',
  },
  summary:
    'Estudio digital de cuatro socios en el que llevo toda la parte técnica: webs de boda en producción desde 2024 y, próximamente, cartas digitales para restaurantes.',
  facts: [
    { label: 'Proyecto', value: 'Webs de boda y cartas digitales' },
    { label: 'Mi papel', value: 'Cofundador y responsable técnico' },
    { label: 'Equipo', value: 'Cuatro socios' },
    { label: 'Estado', value: 'Nos Casamos, en producción desde 2024' },
  ],
  context: {
    title: 'Contexto',
    paragraphs: [
      'Píxel y Papel nace de cuatro socios con una idea común: que cada pareja tenga una web de boda cuidada, con su propia invitación digital y una forma sencilla de saber quién viene.',
      'Con las bodas en marcha, llevamos la misma idea a los restaurantes: convertir algo que siempre fue en papel en una web propia, sin perder el carácter de quien la encarga.',
      'El proyecto une diseño, atención a los clientes y tecnología. Mi parte, como cofundador, es la tecnología: decidir cómo se construye, construirlo y mantenerlo en marcha.',
    ],
  },
  products: {
    title: 'Dos productos',
    items: [
      {
        title: 'Nos Casamos',
        status: 'En producción',
        text: 'La web de cada boda, con una invitación personal para cada invitado y todas las confirmaciones en un solo sitio.',
        link: { label: 'Ver Nos Casamos', href: 'https://www.pixelypapel.com/nos-casamos' },
      },
      {
        title: 'A la Carta',
        status: 'Próximamente',
        text: 'La carta de cada restaurante en una web con su estilo, accesible y en varios idiomas, que el propio local mantiene al día.',
        link: { label: 'Ver A la Carta', href: 'https://www.pixelypapel.com/a-la-carta' },
      },
    ],
  },
  challenge: {
    title: 'El reto',
    paragraphs: [
      'Cada boda es distinta, pero el producto tenía que ser uno. Había que dar a cada pareja una web propia y personalizada sin convertir cada encargo en un desarrollo nuevo.',
    ],
    items: [
      'Webs únicas para cada boda, con su diseño y sus textos, sobre una sola plataforma.',
      'Confirmación de asistencia fácil para invitados de todas las edades, desde el móvil.',
      'Un panel para gestionar invitados y respuestas sin depender de nadie.',
      'Varios idiomas, buen rendimiento y una base fiable para un día que no se repite.',
    ],
  },
  solution: {
    title: 'La solución',
    paragraphs: [
      'Diseñé y construí dos piezas que trabajan juntas: la web del estudio, que presenta los productos, y Nos Casamos, la plataforma que da vida a cada boda.',
    ],
    items: [
      {
        title: 'Una web por boda',
        text: 'Cada boda tiene su propia dirección y su propio diseño, sobre una misma plataforma que no hay que rehacer en cada encargo.',
      },
      {
        title: 'Invitación y confirmación',
        text: 'Cada invitación tiene su enlace personal. Los invitados confirman asistencia, menú, alergias y autobús desde el móvil, sin crear cuentas.',
      },
      {
        title: 'Panel de gestión',
        text: 'Invitados, respuestas, menús y autobuses en un mismo lugar, con importación y exportación en Excel.',
      },
      {
        title: 'Privacidad por defecto',
        text: 'Un mes después de la boda, la web oculta por sí sola los datos sensibles de la pareja, como teléfonos y cuenta bancaria.',
      },
      {
        title: 'Base técnica sólida',
        text: 'Next.js y TypeScript, varios idiomas, base de datos gestionada, tests automáticos y despliegue continuo, con atención al rendimiento y la accesibilidad.',
      },
    ],
  },
  role: {
    title: 'Mi papel',
    paragraphs: [
      'Soy uno de los cuatro socios fundadores y el responsable técnico del proyecto. Me encargo de la arquitectura, el desarrollo de la web del estudio y de los dos productos, la infraestructura y el mantenimiento.',
      'El proyecto es de los cuatro: las decisiones de negocio, el diseño y la relación con los clientes se trabajan en equipo. Mi aportación es que la tecnología esté a la altura de ese trabajo.',
    ],
  },
  result: {
    title: 'El resultado',
    paragraphs: [
      'Nos Casamos está en producción desde 2024 y acompaña a parejas reales en uno de los días más importantes de su vida. Cada nueva web de boda se crea sin empezar de cero.',
      'Lo aprendido con las bodas es el punto de partida de A la Carta, nuestro segundo producto, que llegará próximamente a los restaurantes.',
    ],
  },
  stack: {
    title: 'Tecnología',
    items: [
      'Next.js',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'next-intl',
      'PostgreSQL',
      'Auth.js',
      'Jest',
      'Cypress',
      'Vercel',
    ],
  },
  link: { label: 'Visitar Píxel y Papel', href: 'https://www.pixelypapel.com/' },
  cta: {
    title: '¿Tienes un producto en mente?',
    text: 'Puedo ayudarte a llevarlo a producción con la misma base técnica. Cuéntame tu idea.',
    cta: { label: 'Cuéntame tu proyecto', href: meta.routes.contact },
  },
};
