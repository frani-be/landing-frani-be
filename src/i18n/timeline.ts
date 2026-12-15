import es from '../../public/data/timeline.json';
import en from '../../public/data/timeline.en.json';
import type { Lang } from './ui';

const labels = {
  es: {
    laboral: 'Profesional',
    docencia: 'Docencia',
    voluntariados: 'Comunidad',
    academica: 'Formación',
    present: 'Actualidad',
    months: ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'],
  },
  en: {
    laboral: 'Professional',
    docencia: 'Teaching',
    voluntariados: 'Community',
    academica: 'Education',
    present: 'Present',
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
  },
} as const;

export const colors = {
  laboral: 'var(--color-custom-purple-dark)',
  docencia: '#136559',
  voluntariados: '#a43838',
  academica: '#81500a',
};

export function getTimeline(lang: Lang) {
  const strings = labels[lang];
  function month(date: string) {
    if (date === 'actualidad') return strings.present;
    const [year, number] = date.split('-');
    return `${strings.months[Number(number) - 1]} ${year}`;
  }
  return (lang === 'en' ? en : es).timeline.map(item => {
    const category = item.category as keyof typeof colors;
    const current = item.endDate === 'actualidad';
    const start = item.startDate.slice(0, 4);
    const end = current ? strings.present : item.endDate.slice(0, 4);
    return {
      ...item, current, label: strings[category], color: colors[category],
      years: start === end ? start : `${start} - ${end}`,
      range: `${month(item.startDate)} - ${month(item.endDate)}`,
    };
  }).sort((a, b) =>
    Number(b.current) - Number(a.current) ||
    b.endDate.localeCompare(a.endDate) ||
    b.startDate.localeCompare(a.startDate)
  );
}
