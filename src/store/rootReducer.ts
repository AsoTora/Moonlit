import { combineReducers } from '@reduxjs/toolkit';
import { PersistConfig, createMigrate, persistReducer, PersistedState } from 'redux-persist';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';

import { reduxPersistStorage } from './persistStorage';
import { playerSlice } from './player/player.slice';
import { subscriptionSlice } from './subscription/subscription.slice';
import { createInitialUserState, userSlice } from './user/user.slice';
import { UserState } from './user/user.types';

const reducers = combineReducers({
  [playerSlice.name]: playerSlice.reducer,
  [userSlice.name]: userSlice.reducer,
  [subscriptionSlice.name]: subscriptionSlice.reducer,
});

const migrations = {
  2: (state: PersistedState): PersistedState => {
    const persisted = state as { user?: Partial<UserState> } | undefined;
    const user = persisted?.user;

    if (!user) {
      return state;
    }

    const defaults = createInitialUserState();

    return {
      ...persisted,
      user: {
        ...defaults,
        ...user,
        includeEnglishFallback: user.includeEnglishFallback ?? defaults.includeEnglishFallback,
        region: user.region ?? defaults.region,
        storyLocale: user.storyLocale || defaults.storyLocale,
      },
    } as unknown as PersistedState;
  },
};

const persistConfig: PersistConfig<any> = {
  key: 'root-reducer-persist',
  migrate: createMigrate(migrations),
  stateReconciler: autoMergeLevel2,
  storage: reduxPersistStorage,
  version: 2,
  whitelist: [userSlice.name],
};

export const rootReducer = persistReducer<ReturnType<typeof reducers>>(persistConfig, reducers);
