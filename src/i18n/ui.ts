export type Lang = 'es' | 'en';
export const displayName = 'Frani B.';

export const ui = {
  es: {
    'nav.index': 'Inicio',
    'nav.projects': 'Proyectos',
    'nav.experience': 'Trayectoria',
    'nav.services': 'Servicios',
    'nav.talks': 'Charlas',
    'nav.contact': 'Hablemos',
    'nav.home': 'Ir al inicio',
    'nav.main': 'Navegación principal',
    'nav.menu.open': 'Abrir menú de navegación',
    'nav.menu.close': 'Cerrar menú de navegación',
    'nav.theme': 'Cambiar entre tema claro y oscuro',
    'nav.lang.switch': 'Idioma',
    'a11y.skip': 'Saltar al contenido',
    'contact.title': '¿Hablamos?',
    'contact.lead': 'Cuéntame qué tienes en mente. Podemos conversar sobre tu proyecto, preparar una clase o coordinar una charla.',
    'contact.call': 'Agenda una videollamada',
    'contact.name': 'Nombre',
    'contact.name.ph': 'Tu nombre',
    'contact.email': 'Correo electrónico',
    'contact.email.ph': 'tu@email.com',
    'contact.subject': 'Asunto',
    'contact.subject.ph': '¿En qué te puedo ayudar?',
    'contact.message': 'Mensaje',
    'contact.message.ph': 'Cuéntame tu proyecto...',
    'contact.send': 'Enviar mensaje',
    'contact.mailSubject': 'Nuevo mensaje desde frani.be',
    'contact.sending': 'Enviando…',
    'contact.ok': '¡Mensaje enviado! Te respondo a la brevedad.',
    'contact.err': 'Hubo un error al enviar. Escríbeme directamente a hola@frani.be',
    'footer.signature': '// hecho con código, curiosidad y té',
    'breadcrumb': 'Ruta de navegación',
    'projects.case': 'Ver caso de estudio',
    'projects.all': 'Ver todos los proyectos',
    'services.all': 'Ver todos los servicios',
    'services.details': 'Ver servicio',
    'talks.watch': 'Ver charlas',
  },
  en: {
    'nav.index': 'Home',
    'nav.projects': 'Projects',
    'nav.experience': 'Experience',
    'nav.services': 'Services',
    'nav.talks': 'Talks',
    'nav.contact': "Let's talk",
    'nav.home': 'Go to home',
    'nav.main': 'Main navigation',
    'nav.menu.open': 'Open navigation menu',
    'nav.menu.close': 'Close navigation menu',
    'nav.theme': 'Toggle light and dark theme',
    'nav.lang.switch': 'Language',
    'a11y.skip': 'Skip to content',
    'contact.title': "Let's talk",
    'contact.lead': "Tell me what you have in mind. We can talk about your project, plan a lesson or set up a talk.",
    'contact.call': 'Book a video call',
    'contact.name': 'Name',
    'contact.name.ph': 'Your name',
    'contact.email': 'Email',
    'contact.email.ph': 'you@email.com',
    'contact.subject': 'Subject',
    'contact.subject.ph': 'How can I help you?',
    'contact.message': 'Message',
    'contact.message.ph': 'Tell me about your project...',
    'contact.send': 'Send message',
    'contact.mailSubject': 'New message from frani.be',
    'contact.sending': 'Sending…',
    'contact.ok': 'Message sent! I will get back to you soon.',
    'contact.err': 'Something went wrong. Write me directly at hola@frani.be',
    'footer.signature': '// made with code, curiosity and tea',
    'breadcrumb': 'Breadcrumbs',
    'projects.case': 'Read case study',
    'projects.all': 'View all projects',
    'services.all': 'View all services',
    'services.details': 'Explore service',
    'talks.watch': 'Watch my talks',
  },
} as const;

export type UiKey = keyof (typeof ui)['es'];

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}

/** Prefija rutas internas con /en cuando el idioma es inglés */
export function localePath(path: string, lang: Lang): string {
  const route = path.endsWith('/') ? path : `${path}/`;
  return lang === 'en' ? `/en${route}` : route;
}

export function navigation(lang: Lang) {
  return [
    ['', t(lang, 'nav.index')],
    ['proyectos', t(lang, 'nav.projects')],
    ['trayectoria', t(lang, 'nav.experience')],
    ['servicios', t(lang, 'nav.services')],
    ['charlas', t(lang, 'nav.talks')],
  ] as const;
}
