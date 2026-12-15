export const ICON_PATHS = {
  upRight: 'M7 17 17 7M7 7h10v10',
  down: 'M12 5v14M6 13l6 6 6-6',
  left: 'M19 12H5M11 18l-6-6 6-6',
  right: 'M5 12h14M13 6l6 6-6 6',
  chevronRight: 'M9 6l6 6-6 6',
  download: 'M12 3v12M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4',
} as const;

export type IconName = keyof typeof ICON_PATHS;
