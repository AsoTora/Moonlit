const en = {
  allTales: 'All tales',
  emptyRecentListTitle: "You don't have any\nrecent played stories",
  fallbackBadge: 'EN',
  listenStory: 'Listen Story',
  loadingStory: 'Give us a second to load your story',
  recentPlayed: 'Recent Played',
  storyDuration: 'Story duration',
  yourSavedTales: 'Your saved tales',
};

type StoriesCopy = { [K in keyof typeof en]: string };

const de: StoriesCopy = {
  allTales: 'Alle Geschichten',
  emptyRecentListTitle: 'Du hast noch keine\nzuletzt gehörten Geschichten',
  fallbackBadge: 'EN',
  listenStory: 'Geschichte anhören',
  loadingStory: 'Einen Moment, wir laden deine Geschichte',
  recentPlayed: 'Zuletzt gehört',
  storyDuration: 'Dauer der Geschichte',
  yourSavedTales: 'Deine gespeicherten Geschichten',
};

const es: StoriesCopy = {
  allTales: 'Todos los cuentos',
  emptyRecentListTitle: 'No tienes cuentos\nreproducidos recientemente',
  fallbackBadge: 'EN',
  listenStory: 'Escuchar cuento',
  loadingStory: 'Danos un segundo para cargar tu cuento',
  recentPlayed: 'Reproducidos recientemente',
  storyDuration: 'Duración del cuento',
  yourSavedTales: 'Tus cuentos guardados',
};

const fr: StoriesCopy = {
  allTales: 'Tous les contes',
  emptyRecentListTitle: 'Vous n’avez aucune\nhistoire écoutée récemment',
  fallbackBadge: 'EN',
  listenStory: 'Écouter l’histoire',
  loadingStory: 'Un instant, nous chargeons votre histoire',
  recentPlayed: 'Écoutés récemment',
  storyDuration: 'Durée de l’histoire',
  yourSavedTales: 'Vos contes enregistrés',
};

const pl: StoriesCopy = {
  allTales: 'Wszystkie bajki',
  emptyRecentListTitle: 'Nie masz jeszcze\nostatnio słuchanych bajek',
  fallbackBadge: 'EN',
  listenStory: 'Słuchaj bajki',
  loadingStory: 'Chwila, wczytujemy Twoją bajkę',
  recentPlayed: 'Ostatnio słuchane',
  storyDuration: 'Czas trwania bajki',
  yourSavedTales: 'Twoje zapisane bajki',
};

export const storiesLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
