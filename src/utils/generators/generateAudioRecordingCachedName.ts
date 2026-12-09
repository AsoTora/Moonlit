import { AudioRecordingSchema } from '@/database/schema/audioRecordings/types';

import { getFileExtension } from './getFileExtension';

function cacheLocale(locale: string | null | undefined) {
  const safe = (locale || 'en').replace(/[^a-zA-Z0-9-]/g, '');

  return safe || 'en';
}

function versionHash(value: string) {
  let hash = 5381;

  for (let index = 0; index < value.length; index += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(index)) >>> 0;
  }

  return hash.toString(36);
}

export function generateAudioRecordingCachedName(audioRecording: AudioRecordingSchema) {
  const fileExtension = getFileExtension(audioRecording.audio_url);

  if (!fileExtension || !audioRecording.audio_url) {
    return undefined;
  }

  const locale = cacheLocale(audioRecording.locale);
  const version = versionHash(
    `${audioRecording.audio_url}|${audioRecording.updated_at_timestamp ?? ''}`,
  );

  return `${audioRecording.id}_${locale}_${version}.${fileExtension}`;
}
