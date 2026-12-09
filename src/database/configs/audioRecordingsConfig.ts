import Realm from 'realm';

import { AudioRecordingSchema } from '../schema/audioRecordings/AudioRecordingSchema';
import { ZRKRealmConfiguration } from '../types';

type AudioRecordingMigration = Realm.Object & {
  locale?: string | null;
};

export const audioRecordingsConfig: ZRKRealmConfiguration = {
  deleteCache: () => {},

  deleteRealmIfMigrationNeeded: false,

  onMigration: (oldRealm, newRealm) => {
    if (oldRealm.schemaVersion >= 3) {
      return;
    }

    const recordings = newRealm.objects<AudioRecordingMigration>('AudioRecording');

    recordings.forEach((recording) => {
      if (recording.locale === undefined) {
        recording.locale = null;
      }
    });
  },

  schema: [AudioRecordingSchema],
  schemaVersion: 3,
};
