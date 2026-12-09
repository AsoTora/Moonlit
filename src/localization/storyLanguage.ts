import type { LanguageOption, StoryFallbackMode } from '@/api/stories/stories.types';

import i18n from './localization';

export const DEFAULT_STORY_LOCALE = 'en';

export const UI_LANGUAGE_CODES = ['de', 'en', 'es', 'fr', 'pl'] as const;

export type UiLanguageCode = (typeof UI_LANGUAGE_CODES)[number];

const STORY_LOCALE_BY_BASE_LANGUAGE: Record<string, string> = {
  de: 'de',
  en: 'en',
  es: 'es-MX',
  fr: 'fr',
  pl: 'pl',
};

export const STATIC_LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'en',
    english_name: 'English',
    fallback_code: null,
    language: 'en',
    native_name: 'English',
    region: null,
    story_count: 0,
  },
  {
    code: 'es-MX',
    english_name: 'Spanish',
    fallback_code: 'en',
    language: 'es',
    native_name: 'Español',
    region: 'MX',
    story_count: 0,
  },
  {
    code: 'de',
    english_name: 'German',
    fallback_code: 'en',
    language: 'de',
    native_name: 'Deutsch',
    region: null,
    story_count: 0,
  },
  {
    code: 'fr',
    english_name: 'French',
    fallback_code: 'en',
    language: 'fr',
    native_name: 'Français',
    region: null,
    story_count: 0,
  },
  {
    code: 'pl',
    english_name: 'Polish',
    fallback_code: 'en',
    language: 'pl',
    native_name: 'Polski',
    region: null,
    story_count: 0,
  },
];

export interface ParsedLocaleTag {
  language: string;
  region: string | null;
}

export interface StoryCatalogQuery {
  fallback: StoryFallbackMode;
  locale: string;
  region: string | null;
}

export function readDeviceLocaleTag(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().locale || DEFAULT_STORY_LOCALE;
  } catch {
    return DEFAULT_STORY_LOCALE;
  }
}

export function asStoryLocale(value: unknown): string {
  return typeof value === 'string' && value ? value : DEFAULT_STORY_LOCALE;
}

export function parseLocaleTag(tag: string | null | undefined): ParsedLocaleTag {
  if (typeof tag !== 'string' || !tag) {
    return { language: DEFAULT_STORY_LOCALE, region: null };
  }

  const parts = tag.replace(/_/g, '-').split('-').filter(Boolean);
  const language = (parts[0] || DEFAULT_STORY_LOCALE).toLowerCase();
  const regionPart = parts.slice(1).find((part) => /^[A-Za-z]{2}$/.test(part));

  return {
    language,
    region: regionPart ? regionPart.toUpperCase() : null,
  };
}

export function toBaseLanguage(locale: string | null | undefined): string {
  return parseLocaleTag(locale).language;
}

export function resolveStoryLocale(tag: string | null | undefined): string {
  const { language, region } = parseLocaleTag(tag);

  if (language === 'es' && region === 'MX') {
    return 'es-MX';
  }

  return STORY_LOCALE_BY_BASE_LANGUAGE[language] ?? DEFAULT_STORY_LOCALE;
}

export function toUiLanguage(locale: string | null | undefined): UiLanguageCode {
  const base = toBaseLanguage(locale);

  if ((UI_LANGUAGE_CODES as readonly string[]).includes(base)) {
    return base as UiLanguageCode;
  }

  return DEFAULT_STORY_LOCALE;
}

export function setAppLanguage(locale: string) {
  return i18n.changeLanguage(toUiLanguage(locale));
}

export function toStoryFallback(
  includeEnglishFallback: boolean | null | undefined,
): StoryFallbackMode {
  return includeEnglishFallback === false ? 'none' : 'en';
}

export function toStoryCatalogQuery(input: {
  includeEnglishFallback?: boolean | null;
  region?: string | null;
  storyLocale?: string | null;
}): StoryCatalogQuery {
  return {
    fallback: toStoryFallback(input.includeEnglishFallback),
    locale: input.storyLocale || DEFAULT_STORY_LOCALE,
    region: input.region ?? null,
  };
}

export function toLanguagePillLabel(locale: string | null | undefined): string {
  return toBaseLanguage(locale).slice(0, 2).toUpperCase();
}

export function toFallbackBadgeLabel(
  locale: string | null | undefined,
  fallbackLabel: string,
): string {
  return (locale || fallbackLabel).slice(0, 2).toUpperCase();
}

export function findLanguageOption(
  options: LanguageOption[],
  locale: string,
): LanguageOption | undefined {
  const exact = options.find((option) => option.code === locale);

  if (exact) {
    return exact;
  }

  const base = toBaseLanguage(locale);

  return options.find((option) => toBaseLanguage(option.code) === base);
}

export function languageDisplayName(
  locale: string,
  options: LanguageOption[] = STATIC_LANGUAGE_OPTIONS,
) {
  const match = findLanguageOption(options, locale);

  return match?.native_name || match?.english_name || locale;
}

export function selectedLanguageCode(
  options: LanguageOption[],
  storyLocale: string,
): string | null {
  const exact = options.find((option) => option.code === storyLocale);

  if (exact) {
    return exact.code;
  }

  const baseMatch = options.find(
    (option) => toBaseLanguage(option.code) === toBaseLanguage(storyLocale),
  );

  return baseMatch?.code ?? null;
}
