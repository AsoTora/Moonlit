import { act, renderHook } from '@testing-library/react-native';

import { StoriesRepository } from '@/api/stories/stories';
import { AudioRecordingsDB } from '@/database';
import { useStoryAudioRecordingsUpdate } from '@/screens/StoryPlayerScreens/StoryPlayerScreen/hooks/useStoryAudioRecordingsUpdate';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';

jest.unmock('@/screens/StoryPlayerScreens/StoryPlayerScreen/hooks/useStoryAudioRecordingsUpdate');

jest.mock('@/api/stories/stories', () => ({
  StoriesRepository: {
    getAudioRecordings: jest.fn(),
  },
}));

jest.mock('@/database', () => ({
  AudioRecordingsDB: {
    delete: jest.fn(),
    objects: jest.fn(() => ({
      filtered: jest.fn(() => []),
    })),
    upsert: jest.fn().mockResolvedValue([[], []]),
  },
}));

const recording = {
  audio_url: 'https://cdn.example/voice.mp3',
  created_at_timestamp: '2023-01-01T00:00:00Z',
  duration: 10,
  id: 4,
  locale: 'en',
  name: 'Narrator',
  size: 100,
  story_id: 1,
  updated_at_timestamp: '2023-01-02T00:00:00Z',
  voices: {
    cover_url: 'https://cdn.example/voice.jpg',
    id: 7,
    is_free: true,
    name: 'Narrator',
  },
};

describe('useStoryAudioRecordingsUpdate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (selectStoryLocale as jest.Mock).mockImplementation(() => 'en');
    (selectRegion as jest.Mock).mockImplementation(() => null);
    (selectIncludeEnglishFallback as jest.Mock).mockImplementation(() => true);
    (AudioRecordingsDB.upsert as jest.Mock).mockResolvedValue([[], []]);
    (AudioRecordingsDB.objects as jest.Mock).mockReturnValue({
      filtered: jest.fn(() => []),
    });
  });

  it('discards a stale recordings response when a newer request is active', async () => {
    const resolvers: Array<(value: unknown) => void> = [];
    let storyLocale = 'en';

    (StoriesRepository.getAudioRecordings as jest.Mock).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolvers.push(resolve);
        }),
    );
    (selectStoryLocale as jest.Mock).mockImplementation(() => storyLocale);
    (selectRegion as jest.Mock).mockImplementation(() => 'PL');
    (selectIncludeEnglishFallback as jest.Mock).mockImplementation(() => true);

    const { rerender } = await renderHook(() => useStoryAudioRecordingsUpdate(1));

    await act(async () => {
      await Promise.resolve();
    });

    storyLocale = 'pl';
    await rerender({ locale: storyLocale });

    await act(async () => {
      await Promise.resolve();
    });

    await act(async () => {
      resolvers[0]([recording]);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(AudioRecordingsDB.upsert).not.toHaveBeenCalled();
    expect(AudioRecordingsDB.delete).not.toHaveBeenCalled();

    await act(async () => {
      resolvers[1]([{ ...recording, id: 9, locale: 'pl' }]);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(AudioRecordingsDB.upsert).toHaveBeenCalledTimes(1);
    expect((AudioRecordingsDB.upsert as jest.Mock).mock.calls[0][0][0].id).toBe(9);
    expect(AudioRecordingsDB.delete).toHaveBeenCalledTimes(1);
    expect(AudioRecordingsDB.delete).toHaveBeenCalledWith([], expect.any(Function));
  });

  it('does not retry a failed request after the effect is disposed', async () => {
    let rejectRequest: (reason?: unknown) => void = () => undefined;

    (StoriesRepository.getAudioRecordings as jest.Mock).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectRequest = reject;
        }),
    );

    const { unmount } = await renderHook(() => useStoryAudioRecordingsUpdate(1));

    await act(async () => {
      await Promise.resolve();
    });

    await unmount();

    await act(async () => {
      rejectRequest(new Error('stale failure'));
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(StoriesRepository.getAudioRecordings).toHaveBeenCalledTimes(1);
    expect(AudioRecordingsDB.upsert).not.toHaveBeenCalled();
  });
});
