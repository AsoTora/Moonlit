const en = {
  contactUs: 'Contact us',
  includeEnglishStories: 'Include English stories',
  includeEnglishStoriesSubtitle: 'Show English tales when a story is missing in your language',
  language: 'Language',
  manageYourSubscription: 'Manage your subscription',
  privacyPolicy: 'Privacy policy',
  rateApp: 'Rate App',
  storyLanguage: 'Story language',
  termsOfService: 'Terms of Service',
  title: 'Settings',
};

type SettingsCopy = { [K in keyof typeof en]: string };

const de: SettingsCopy = {
  contactUs: 'Kontaktiere uns',
  includeEnglishStories: 'Englische Geschichten einschließen',
  includeEnglishStoriesSubtitle:
    'Zeige englische Geschichten, wenn eine Geschichte in deiner Sprache fehlt',
  language: 'Sprache',
  manageYourSubscription: 'Abo verwalten',
  privacyPolicy: 'Datenschutz',
  rateApp: 'App bewerten',
  storyLanguage: 'Sprache der Geschichten',
  termsOfService: 'Nutzungsbedingungen',
  title: 'Einstellungen',
};

const es: SettingsCopy = {
  contactUs: 'Contáctanos',
  includeEnglishStories: 'Incluir cuentos en inglés',
  includeEnglishStoriesSubtitle: 'Muestra cuentos en inglés cuando falta uno en tu idioma',
  language: 'Idioma',
  manageYourSubscription: 'Administrar tu suscripción',
  privacyPolicy: 'Política de privacidad',
  rateApp: 'Calificar la app',
  storyLanguage: 'Idioma de los cuentos',
  termsOfService: 'Términos del servicio',
  title: 'Ajustes',
};

const fr: SettingsCopy = {
  contactUs: 'Nous contacter',
  includeEnglishStories: 'Inclure les histoires en anglais',
  includeEnglishStoriesSubtitle:
    'Affiche les contes en anglais lorsqu’une histoire manque dans votre langue',
  language: 'Langue',
  manageYourSubscription: 'Gérer votre abonnement',
  privacyPolicy: 'Politique de confidentialité',
  rateApp: 'Noter l’app',
  storyLanguage: 'Langue des histoires',
  termsOfService: 'Conditions d’utilisation',
  title: 'Réglages',
};

const pl: SettingsCopy = {
  contactUs: 'Skontaktuj się z nami',
  includeEnglishStories: 'Dołącz angielskie bajki',
  includeEnglishStoriesSubtitle: 'Pokaż angielskie bajki, gdy brakuje bajki w Twoim języku',
  language: 'Język',
  manageYourSubscription: 'Zarządzaj subskrypcją',
  privacyPolicy: 'Polityka prywatności',
  rateApp: 'Oceń aplikację',
  storyLanguage: 'Język bajek',
  termsOfService: 'Warunki korzystania',
  title: 'Ustawienia',
};

export const settingsLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
