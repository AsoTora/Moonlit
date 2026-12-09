import pipe from 'lodash/fp/pipe';

import { DEFAULT_STORY_LOCALE } from '@/localization/storyLanguage';

import { RootState } from '../store';

import { UserState } from './user.types';

const userSelector = (state: RootState) => state.user;

const withLanguageDefaults = (state: Partial<UserState> | undefined) => ({
  includeEnglishFallback: state?.includeEnglishFallback ?? true,
  region: state?.region ?? null,
  storyLocale: state?.storyLocale || DEFAULT_STORY_LOCALE,
});

export const selectIsFullVersion = pipe(userSelector, (state) => state.isFullVersion);

export const selectFreeOfferDays = pipe(userSelector, (state) => state.freeOfferDays);

export const selectStoryLocale = pipe(
  userSelector,
  (state) => withLanguageDefaults(state).storyLocale,
);

export const selectIncludeEnglishFallback = pipe(
  userSelector,
  (state) => withLanguageDefaults(state).includeEnglishFallback,
);

export const selectRegion = pipe(userSelector, (state) => withLanguageDefaults(state).region);
