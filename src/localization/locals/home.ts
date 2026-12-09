const en = {
  allTales: 'All tales',
  featuringTales: 'Featuring tales',
  freeTales: 'Free tales',
  popularTales: 'Popular tales',
};

type HomeCopy = { [K in keyof typeof en]: string };

const de: HomeCopy = {
  allTales: 'Alle Geschichten',
  featuringTales: 'Empfohlene Geschichten',
  freeTales: 'Kostenlose Geschichten',
  popularTales: 'Beliebte Geschichten',
};

const es: HomeCopy = {
  allTales: 'Todos los cuentos',
  featuringTales: 'Cuentos destacados',
  freeTales: 'Cuentos gratis',
  popularTales: 'Cuentos populares',
};

const fr: HomeCopy = {
  allTales: 'Tous les contes',
  featuringTales: 'Contes à la une',
  freeTales: 'Contes gratuits',
  popularTales: 'Contes populaires',
};

const pl: HomeCopy = {
  allTales: 'Wszystkie bajki',
  featuringTales: 'Polecane bajki',
  freeTales: 'Darmowe bajki',
  popularTales: 'Popularne bajki',
};

export const homeLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
