import {
  createInitialUserState,
  setIncludeEnglishFallback,
  setRegion,
  setStoryLocale,
  userSlice,
} from '@/store/user/user.slice';

describe('user language preferences', () => {
  it('detects a supported story locale and device region', () => {
    expect(createInitialUserState('es-MX')).toEqual({
      freeOfferDays: 3,
      includeEnglishFallback: true,
      isFullVersion: false,
      region: 'MX',
      storyLocale: 'es-MX',
    });
  });

  it('keeps a same-language region while mapping the catalog locale', () => {
    expect(createInitialUserState('de-DE')).toMatchObject({ region: 'DE', storyLocale: 'de' });
    expect(createInitialUserState('es-ES')).toMatchObject({ region: 'ES', storyLocale: 'es-MX' });
    expect(createInitialUserState('fr-FR')).toMatchObject({ region: 'FR', storyLocale: 'fr' });
    expect(createInitialUserState('pl-PL')).toMatchObject({ region: 'PL', storyLocale: 'pl' });
    expect(createInitialUserState('en-GB')).toMatchObject({ region: 'GB', storyLocale: 'en' });
    expect(createInitialUserState('es-MX')).toMatchObject({ region: 'MX', storyLocale: 'es-MX' });
  });

  it('falls back to English when the device language is not supported', () => {
    const state = createInitialUserState('ja-JP');

    expect(state.storyLocale).toBe('en');
    expect(state.includeEnglishFallback).toBe(true);
    expect(state.region).toBe('JP');
  });

  it('stores story locale, English fallback, and region', () => {
    const withLocale = userSlice.reducer(createInitialUserState('en'), setStoryLocale('de'));
    const withFallback = userSlice.reducer(withLocale, setIncludeEnglishFallback(false));
    const withRegion = userSlice.reducer(withFallback, setRegion('DE'));

    expect(withRegion.storyLocale).toBe('de');
    expect(withRegion.includeEnglishFallback).toBe(false);
    expect(withRegion.region).toBe('DE');
  });

  it('keeps a story locale when the payload is empty', () => {
    const state = userSlice.reducer(createInitialUserState('fr'), setStoryLocale(''));

    expect(state.storyLocale).toBe('fr');
  });
});
