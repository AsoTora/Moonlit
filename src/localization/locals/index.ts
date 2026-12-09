import { categoriesLocalization } from './categories';
import { commonLocalization } from './common';
import { favoritesLocalization } from './favorites';
import { homeLocalization } from './home';
import { onboardingLocalization } from './onboarding';
import { paywallLocalization } from './paywall';
import { promotionLocalization } from './promotion';
import { settingsLocalization } from './settings';
import { storiesLocalization } from './stories';

type LocaleCode = 'de' | 'en' | 'es' | 'fr' | 'pl';

const buildLocale = (code: LocaleCode) => ({
  categories: categoriesLocalization[code],
  common: commonLocalization[code],
  favorites: favoritesLocalization[code],
  home: homeLocalization[code],
  onboarding: onboardingLocalization[code],
  paywall: paywallLocalization[code],
  promotion: promotionLocalization[code],
  settings: settingsLocalization[code],
  stories: storiesLocalization[code],
});

export const localizedResources = {
  de: buildLocale('de'),
  en: buildLocale('en'),
  es: buildLocale('es'),
  fr: buildLocale('fr'),
  pl: buildLocale('pl'),
};
