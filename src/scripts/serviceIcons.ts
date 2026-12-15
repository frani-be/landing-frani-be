import development from '../assets/icons/desarrollo-web.webp';
import ux from '../assets/icons/estrategia-ux.webp';
import lessons from '../assets/icons/clases-particulares.webp';
import audit from '../assets/icons/auditoria-cro-seo.webp';
import consulting from '../assets/icons/asesorias-personales.webp';
import ugc from '../assets/icons/ugc.webp';
import mentoring from '../assets/icons/mentorias-charlas.webp';
import freelance from '../assets/icons/apoyo-freelance.webp';
import content from '../assets/icons/generacion-contenido.webp';

export const serviceIcons = {
  'desarrollo-web': development,
  'estrategia-ux': ux,
  'clases-particulares': lessons,
};

export type ServiceSlug = keyof typeof serviceIcons;

export function servicePaths() {
  return (Object.keys(serviceIcons) as ServiceSlug[]).map(slug => ({ params: { slug }, props: { slug } }));
}

export const secondaryIcons = {
  'auditoria-cro-seo': audit,
  'asesorias-personales': consulting,
  ugc,
  'mentorias-charlas': mentoring,
  'apoyo-freelance': freelance,
  'generacion-contenido': content,
};
