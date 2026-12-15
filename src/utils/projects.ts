import es from '../../public/data/projects.json';
import en from '../../public/data/projects.en.json';
import type { Lang } from '../i18n/ui';

type ProjectData = (typeof es.projects)[number];
type GalleryItem = ProjectData['screens'][number] & { mobile?: boolean };
export type Project = Omit<ProjectData, 'screens'> & { screens: GalleryItem[] };

export function projects(lang: Lang): Project[] {
  return lang === 'es' ? es.projects : en.projects;
}

export function projectPaths(lang: Lang) {
  return projects(lang).map(project => ({ params: { id: project.id }, props: { project } }));
}

export function screenshot(id: string, image: string) {
  return `/images/projects/${id}/${image}.webp`;
}

export function screenshotPreview(id: string, image: string, mobile = false) {
  const widths = mobile
    ? { '-xs': 144, '-sm': 288, '-md': 576, '': 1170 }
    : { '-sm': 720, '-md': 1080, '-lg': 1440, '-xl': 2160 };

  return {
    src: screenshot(id, `${image}-sm`),
    srcset: Object.entries(widths)
      .map(([suffix, width]) => `${screenshot(id, image + suffix)} ${width}w`)
      .join(', '),
    width: mobile ? 390 : 1440,
    height: mobile ? 844 : 900,
  };
}
