import Realm from 'realm';

import { ColorSchema } from '../schema/stories/ColorSchema';
import { StorySchema } from '../schema/stories/StorySchema';
import { ZRKRealmConfiguration } from '../types';

type StoryMigration = Realm.Object & {
  is_fallback?: boolean | null;
  is_in_catalog?: boolean | null;
  locale?: string | null;
};

export const storiesConfig: ZRKRealmConfiguration = {
  deleteCache: () => {},

  deleteRealmIfMigrationNeeded: false,

  onMigration: (oldRealm, newRealm) => {
    const stories = newRealm.objects<StoryMigration>('Story');

    if (oldRealm.schemaVersion < 5) {
      stories.forEach((story) => {
        if (story.locale === undefined) {
          story.locale = null;
        }

        if (story.is_fallback === undefined) {
          story.is_fallback = false;
        }
      });
    }

    if (oldRealm.schemaVersion < 6) {
      stories.forEach((story) => {
        story.is_in_catalog = true;
      });
    }
  },

  schema: [StorySchema, ColorSchema],
  schemaVersion: 6,
};
