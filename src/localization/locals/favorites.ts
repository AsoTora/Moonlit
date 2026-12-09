const en = {
  emptyListTitle: "You don't have any\nsaved stories",
};

type FavoritesCopy = { [K in keyof typeof en]: string };

const de: FavoritesCopy = {
  emptyListTitle: 'Du hast noch keine\ngespeicherten Geschichten',
};

const es: FavoritesCopy = {
  emptyListTitle: 'No tienes cuentos\nguardados',
};

const fr: FavoritesCopy = {
  emptyListTitle: 'Vous n’avez aucune\nhistoire enregistrée',
};

const pl: FavoritesCopy = {
  emptyListTitle: 'Nie masz jeszcze\nzapisanych bajek',
};

export const favoritesLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
