const en = {};

type OnboardingCopy = { [K in keyof typeof en]: string };

const de: OnboardingCopy = {};
const es: OnboardingCopy = {};
const fr: OnboardingCopy = {};
const pl: OnboardingCopy = {};

export const onboardingLocalization = {
  de,
  en,
  es,
  fr,
  pl,
};
