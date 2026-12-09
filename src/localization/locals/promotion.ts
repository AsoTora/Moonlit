const en = {
  beginYourAdventure: 'Begin your adventure',
  freeDays: '{{count}} days for free',
  getFreeOffer: 'Get {{count}} days free',
  tryFreeOffer: 'Try {{count}} days for free',
  unlockAllFairytalesSubtitle: 'and calming voices to\ngently lull your little one to sleep',
  unlockAllFairytalesTitle: 'Unlock all fairytales',
  unlockAllVoices: 'Unlock all voices',
};

type PromotionCopy = { [K in keyof typeof en]: string };

const de: PromotionCopy = {
  beginYourAdventure: 'Beginne dein Abenteuer',
  freeDays: '{{count}} Tage kostenlos',
  getFreeOffer: '{{count}} Tage gratis erhalten',
  tryFreeOffer: '{{count}} Tage kostenlos testen',
  unlockAllFairytalesSubtitle: 'und ruhige Stimmen, die\ndein Kind sanft in den Schlaf wiegen',
  unlockAllFairytalesTitle: 'Alle Märchen freischalten',
  unlockAllVoices: 'Alle Stimmen freischalten',
};

const es: PromotionCopy = {
  beginYourAdventure: 'Empieza tu aventura',
  freeDays: '{{count}} días gratis',
  getFreeOffer: 'Obtén {{count}} días gratis',
  tryFreeOffer: 'Prueba {{count}} días gratis',
  unlockAllFairytalesSubtitle: 'y voces tranquilas para\nacunar a tu pequeño hasta dormir',
  unlockAllFairytalesTitle: 'Desbloquea todos los cuentos',
  unlockAllVoices: 'Desbloquea todas las voces',
};

const fr: PromotionCopy = {
  beginYourAdventure: 'Commencez votre aventure',
  freeDays: '{{count}} jours gratuits',
  getFreeOffer: 'Obtenez {{count}} jours gratuits',
  tryFreeOffer: 'Essayez {{count}} jours gratuits',
  unlockAllFairytalesSubtitle: 'et des voix apaisantes pour\nendormir doucement votre enfant',
  unlockAllFairytalesTitle: 'Débloquez tous les contes',
  unlockAllVoices: 'Débloquez toutes les voix',
};

const pl: PromotionCopy = {
  beginYourAdventure: 'Zacznij swoją przygodę',
  freeDays: '{{count}} dni za darmo',
  getFreeOffer: 'Odbierz {{count}} dni za darmo',
  tryFreeOffer: 'Wypróbuj {{count}} dni za darmo',
  unlockAllFairytalesSubtitle: 'i spokojne głosy, które\nłagodnie ukołyszą dziecko do snu',
  unlockAllFairytalesTitle: 'Odblokuj wszystkie bajki',
  unlockAllVoices: 'Odblokuj wszystkie głosy',
};

export const promotionLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
