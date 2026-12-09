import { RootState } from '@/store/store';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';

jest.unmock('@/store/user/user.selector');

describe('user language selectors', () => {
  it('fills defaults when older persisted state has no language keys', () => {
    const legacyState = {
      user: {
        freeOfferDays: 3,
        isFullVersion: false,
      },
    } as RootState;

    expect(selectStoryLocale(legacyState)).toBe('en');
    expect(selectIncludeEnglishFallback(legacyState)).toBe(true);
    expect(selectRegion(legacyState)).toBeNull();
  });

  it('returns stored language preferences', () => {
    const state = {
      user: {
        freeOfferDays: 3,
        includeEnglishFallback: false,
        isFullVersion: true,
        region: 'PL',
        storyLocale: 'pl',
      },
    } as RootState;

    expect(selectStoryLocale(state)).toBe('pl');
    expect(selectIncludeEnglishFallback(state)).toBe(false);
    expect(selectRegion(state)).toBe('PL');
  });
});
