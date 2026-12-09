import i18n from '@/localization/localization';
import {
  asStoryLocale,
  languageDisplayName,
  parseLocaleTag,
  resolveStoryLocale,
  selectedLanguageCode,
  setAppLanguage,
  STATIC_LANGUAGE_OPTIONS,
  toFallbackBadgeLabel,
  toLanguagePillLabel,
  toStoryCatalogQuery,
  toUiLanguage,
} from '@/localization/storyLanguage';

describe('storyLanguage', () => {
  it('parses a BCP-47 tag into language and region', () => {
    expect(parseLocaleTag('es-MX')).toEqual({ language: 'es', region: 'MX' });
    expect(parseLocaleTag('en_US')).toEqual({ language: 'en', region: 'US' });
    expect(parseLocaleTag('zh-Hans-CN')).toEqual({ language: 'zh', region: 'CN' });
    expect(parseLocaleTag(undefined)).toEqual({ language: 'en', region: null });
    expect(asStoryLocale('de')).toBe('de');
    expect(asStoryLocale(true)).toBe('en');
  });

  it('keeps the region when it matches the language subtag', () => {
    expect(parseLocaleTag('de-DE')).toEqual({ language: 'de', region: 'DE' });
    expect(resolveStoryLocale('de-DE')).toBe('de');
    expect(parseLocaleTag('es-ES')).toEqual({ language: 'es', region: 'ES' });
    expect(resolveStoryLocale('es-ES')).toBe('es-MX');
    expect(parseLocaleTag('fr-FR')).toEqual({ language: 'fr', region: 'FR' });
    expect(resolveStoryLocale('fr-FR')).toBe('fr');
    expect(parseLocaleTag('pl-PL')).toEqual({ language: 'pl', region: 'PL' });
    expect(resolveStoryLocale('pl-PL')).toBe('pl');
    expect(parseLocaleTag('en-GB')).toEqual({ language: 'en', region: 'GB' });
    expect(resolveStoryLocale('en-GB')).toBe('en');
    expect(parseLocaleTag('es-MX')).toEqual({ language: 'es', region: 'MX' });
    expect(resolveStoryLocale('es-MX')).toBe('es-MX');
  });

  it('maps a device locale to a supported story locale', () => {
    expect(resolveStoryLocale('es-MX')).toBe('es-MX');
    expect(resolveStoryLocale('es-ES')).toBe('es-MX');
    expect(resolveStoryLocale('de-AT')).toBe('de');
    expect(resolveStoryLocale('fr')).toBe('fr');
    expect(resolveStoryLocale('pl-PL')).toBe('pl');
    expect(resolveStoryLocale('ja-JP')).toBe('en');
  });

  it('maps UI language tags onto the bundled languages', () => {
    expect(toUiLanguage('es-MX')).toBe('es');
    expect(toUiLanguage('de-DE')).toBe('de');
    expect(toUiLanguage('ja-JP')).toBe('en');
  });

  it('changes i18n language with an English fallback', async () => {
    await setAppLanguage('es-MX');
    expect(i18n.language).toBe('es');

    await setAppLanguage('ja-JP');
    expect(i18n.language).toBe('en');

    await setAppLanguage('en');
  });

  it('builds catalog query params from preferences', () => {
    expect(
      toStoryCatalogQuery({
        includeEnglishFallback: false,
        region: 'MX',
        storyLocale: 'es-MX',
      }),
    ).toEqual({
      fallback: 'none',
      locale: 'es-MX',
      region: 'MX',
    });

    expect(toStoryCatalogQuery({})).toEqual({
      fallback: 'en',
      locale: 'en',
      region: null,
    });
  });

  it('formats pill and fallback badge labels', () => {
    expect(toLanguagePillLabel('es-MX')).toBe('ES');
    expect(toLanguagePillLabel('de')).toBe('DE');
    expect(toFallbackBadgeLabel('en', 'EN')).toBe('EN');
    expect(toFallbackBadgeLabel(undefined, 'EN')).toBe('EN');
  });

  it('resolves a display name and a single selected language code', () => {
    expect(languageDisplayName('es')).toBe('Español');
    expect(languageDisplayName('de', STATIC_LANGUAGE_OPTIONS)).toBe('Deutsch');
    expect(selectedLanguageCode(STATIC_LANGUAGE_OPTIONS, 'es')).toBe('es-MX');
    expect(selectedLanguageCode(STATIC_LANGUAGE_OPTIONS, 'fr')).toBe('fr');
  });
});
