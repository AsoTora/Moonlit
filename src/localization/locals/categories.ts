const en = {
  ANIMAL_TALES: 'Animal Tales',
  CLASSIC_TRANSFORMATIONS: 'Classic Transformations',
  FOREST_ADVENTURES: 'Forest Adventures',
  HEROIC_TALES: 'Heroic Tales',
  KINGDOMS_AND_CASTELS: 'Kingdoms and Castles',
  MAGICAL_CREATURES_AND_HELPERS: 'Magical Creatures and Helpers',
  MAGICAL_JOURNEYS: 'Magical Journeys',
  MYSTERIES_AND_ENIGMAS: 'Mysteries and Enigmas',
  TALES_OF_LOVE_AND_FRIENDSHIP: 'Tales of Love and Friendship',
  TALES_OF_MAGICAL_OBJECTS: 'Tales of Magical Objects',
  TALES_OF_OVERCOMING: 'Tales of Overcoming',
  TALES_OF_WIZARDS_AND_WITCHES: 'Tales of Wizards and Witches',
};

type CategoriesCopy = { [K in keyof typeof en]: string };

const de: CategoriesCopy = {
  ANIMAL_TALES: 'Tiergeschichten',
  CLASSIC_TRANSFORMATIONS: 'Klassische Verwandlungen',
  FOREST_ADVENTURES: 'Waldabenteuer',
  HEROIC_TALES: 'Heldengeschichten',
  KINGDOMS_AND_CASTELS: 'Königreiche und Burgen',
  MAGICAL_CREATURES_AND_HELPERS: 'Magische Wesen und Helfer',
  MAGICAL_JOURNEYS: 'Magische Reisen',
  MYSTERIES_AND_ENIGMAS: 'Rätsel und Geheimnisse',
  TALES_OF_LOVE_AND_FRIENDSHIP: 'Geschichten von Liebe und Freundschaft',
  TALES_OF_MAGICAL_OBJECTS: 'Geschichten von magischen Gegenständen',
  TALES_OF_OVERCOMING: 'Geschichten vom Überwinden',
  TALES_OF_WIZARDS_AND_WITCHES: 'Geschichten von Zauberern und Hexen',
};

const es: CategoriesCopy = {
  ANIMAL_TALES: 'Cuentos de animales',
  CLASSIC_TRANSFORMATIONS: 'Transformaciones clásicas',
  FOREST_ADVENTURES: 'Aventuras en el bosque',
  HEROIC_TALES: 'Cuentos heroicos',
  KINGDOMS_AND_CASTELS: 'Reinos y castillos',
  MAGICAL_CREATURES_AND_HELPERS: 'Criaturas mágicas y ayudantes',
  MAGICAL_JOURNEYS: 'Viajes mágicos',
  MYSTERIES_AND_ENIGMAS: 'Misterios y enigmas',
  TALES_OF_LOVE_AND_FRIENDSHIP: 'Cuentos de amor y amistad',
  TALES_OF_MAGICAL_OBJECTS: 'Cuentos de objetos mágicos',
  TALES_OF_OVERCOMING: 'Cuentos de superación',
  TALES_OF_WIZARDS_AND_WITCHES: 'Cuentos de magos y brujas',
};

const fr: CategoriesCopy = {
  ANIMAL_TALES: 'Contes d’animaux',
  CLASSIC_TRANSFORMATIONS: 'Transformations classiques',
  FOREST_ADVENTURES: 'Aventures en forêt',
  HEROIC_TALES: 'Contes héroïques',
  KINGDOMS_AND_CASTELS: 'Royaumes et châteaux',
  MAGICAL_CREATURES_AND_HELPERS: 'Créatures magiques et aides',
  MAGICAL_JOURNEYS: 'Voyages magiques',
  MYSTERIES_AND_ENIGMAS: 'Mystères et énigmes',
  TALES_OF_LOVE_AND_FRIENDSHIP: 'Contes d’amour et d’amitié',
  TALES_OF_MAGICAL_OBJECTS: 'Contes d’objets magiques',
  TALES_OF_OVERCOMING: 'Contes de dépassement',
  TALES_OF_WIZARDS_AND_WITCHES: 'Contes de sorciers et de sorcières',
};

const pl: CategoriesCopy = {
  ANIMAL_TALES: 'Bajki o zwierzętach',
  CLASSIC_TRANSFORMATIONS: 'Klasyczne przemiany',
  FOREST_ADVENTURES: 'Leśne przygody',
  HEROIC_TALES: 'Bohaterskie opowieści',
  KINGDOMS_AND_CASTELS: 'Królestwa i zamki',
  MAGICAL_CREATURES_AND_HELPERS: 'Magiczne stworzenia i pomocnicy',
  MAGICAL_JOURNEYS: 'Magiczne podróże',
  MYSTERIES_AND_ENIGMAS: 'Tajemnice i zagadki',
  TALES_OF_LOVE_AND_FRIENDSHIP: 'Opowieści o miłości i przyjaźni',
  TALES_OF_MAGICAL_OBJECTS: 'Opowieści o magicznych przedmiotach',
  TALES_OF_OVERCOMING: 'Opowieści o pokonywaniu trudności',
  TALES_OF_WIZARDS_AND_WITCHES: 'Opowieści o czarodziejach i wiedźmach',
};

export const categoriesLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
