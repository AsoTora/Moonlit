import { PayloadAction, createSlice } from '@reduxjs/toolkit';

import {
  readDeviceLocaleTag,
  resolveStoryLocale,
  parseLocaleTag,
} from '@/localization/storyLanguage';

import { UserState } from './user.types';

export function createInitialUserState(deviceLocaleTag?: string): UserState {
  const tag = deviceLocaleTag ?? readDeviceLocaleTag();
  const { region } = parseLocaleTag(tag);

  return {
    freeOfferDays: 3,
    includeEnglishFallback: true,
    isFullVersion: false,
    region,
    storyLocale: resolveStoryLocale(tag),
  };
}

export const initialState: UserState = createInitialUserState();

export const userSlice = createSlice({
  initialState,
  name: 'user',
  reducers: {
    lockFullVersion: (state) => {
      state.isFullVersion = false;
    },
    setFreeOfferDays: (state, { payload }: PayloadAction<number>) => {
      state.freeOfferDays = payload;
    },
    setIncludeEnglishFallback: (state, { payload }: PayloadAction<boolean>) => {
      state.includeEnglishFallback = payload;
    },
    setRegion: (state, { payload }: PayloadAction<string | null>) => {
      state.region = payload;
    },
    setStoryLocale: (state, { payload }: PayloadAction<string>) => {
      if (payload) {
        state.storyLocale = payload;
      }
    },
    unlockFullVersion: (state) => {
      state.isFullVersion = true;
    },
  },
});

export const {
  lockFullVersion,
  setFreeOfferDays,
  setIncludeEnglishFallback,
  setRegion,
  setStoryLocale,
  unlockFullVersion,
} = userSlice.actions;
