import { AudioRecordingSchema } from '@/database/schema/audioRecordings/types';

import { generateAudioRecordingCachedName } from '../generators/generateAudioRecordingCachedName';

const createMockAudioRecording = (
  overrides: Partial<AudioRecordingSchema> = {},
): AudioRecordingSchema => ({
  audio_url: 'https://example.com/audio/recording.mp3',
  cover_url: 'https://example.com/cover.jpg',
  created_at_timestamp: 1000,
  duration: 120,
  id: 5,
  is_free: true,
  name: 'Test Recording',
  size: 1024,
  story_id: 1,
  updated_at_timestamp: 1000,
  voice_id: 1,
  voice_name: 'Test Voice',
  ...overrides,
});

describe('generateAudioRecordingCachedName', () => {
  it('includes the id, locale, version hash, and extension', () => {
    const recording = createMockAudioRecording();
    const cachedName = generateAudioRecordingCachedName(recording);

    expect(cachedName).toMatch(/^5_en_[0-9a-z]+\.mp3$/);
    expect(generateAudioRecordingCachedName(recording)).toBe(cachedName);
  });

  it('changes the name when the locale changes', () => {
    const english = generateAudioRecordingCachedName(createMockAudioRecording());
    const spanish = generateAudioRecordingCachedName(createMockAudioRecording({ locale: 'es-MX' }));

    expect(spanish).toMatch(/^5_es-MX_[0-9a-z]+\.mp3$/);
    expect(spanish).not.toBe(english);
  });

  it('changes the name when the audio URL or update time changes', () => {
    const original = generateAudioRecordingCachedName(createMockAudioRecording());
    const updatedUrl = generateAudioRecordingCachedName(
      createMockAudioRecording({ audio_url: 'https://example.com/audio/other.mp3' }),
    );
    const updatedTime = generateAudioRecordingCachedName(
      createMockAudioRecording({ updated_at_timestamp: 2000 }),
    );

    expect(updatedUrl).not.toBe(original);
    expect(updatedTime).not.toBe(original);
    expect(updatedUrl).toMatch(/\.mp3$/);
  });

  it('handles wav and nested paths', () => {
    expect(
      generateAudioRecordingCachedName(
        createMockAudioRecording({
          audio_url: 'https://example.com/audio/my-recording.wav',
          id: 10,
        }),
      ),
    ).toMatch(/^10_en_[0-9a-z]+\.wav$/);

    expect(
      generateAudioRecordingCachedName(
        createMockAudioRecording({
          audio_url: 'https://cdn.example.com/voices/en/story1.m4a',
          id: 77,
        }),
      ),
    ).toMatch(/^77_en_[0-9a-z]+\.m4a$/);
  });

  it('returns undefined when audio_url is empty', () => {
    const recording = createMockAudioRecording({ audio_url: '' });

    expect(generateAudioRecordingCachedName(recording)).toBeUndefined();
  });
});
