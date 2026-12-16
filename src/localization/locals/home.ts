const en = {
  allTales: 'All tales',
  featuringTales: 'Featuring tales',
  freeTales: 'Free tales',
  homeTab: 'Home',
  openTab: 'Open {{data}}',
  popularTales: 'Popular tales',
  searchPlaceholder: 'Look for stories',
};

type HomeCopy = { [K in keyof typeof en]: string };

const de: HomeCopy = {
  allTales: 'Alle Geschichten',
  featuringTales: 'Empfohlene Geschichten',
  freeTales: 'Kostenlose Geschichten',
  homeTab: 'Start',
  openTab: '{{data}} öffnen',
  popularTales: 'Beliebte Geschichten',
  searchPlaceholder: 'Geschichten suchen',
};

const es: HomeCopy = {
  allTales: 'Todos los cuentos',
  featuringTales: 'Cuentos destacados',
  freeTales: 'Cuentos gratis',
  homeTab: 'Inicio',
  openTab: 'Abrir {{data}}',
  popularTales: 'Cuentos populares',
  searchPlaceholder: 'Buscar cuentos',
};

const fr: HomeCopy = {
  allTales: 'Tous les contes',
  featuringTales: 'Contes à la une',
  freeTales: 'Contes gratuits',
  homeTab: 'Accueil',
  openTab: 'Ouvrir {{data}}',
  popularTales: 'Contes populaires',
  searchPlaceholder: 'Rechercher des contes',
};

const pl: HomeCopy = {
  allTales: 'Wszystkie bajki',
  featuringTales: 'Polecane bajki',
  freeTales: 'Darmowe bajki',
  homeTab: 'Start',
  openTab: 'Otwórz {{data}}',
  popularTales: 'Popularne bajki',
  searchPlaceholder: 'Szukaj bajek',
};

export const homeLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
