import { act, renderHook } from '@testing-library/react-native';

import { StoriesRepository } from '@/api/stories/stories';
import { StoriesDB } from '@/database';
import { useStoriesUpdate } from '@/hooks/content/useStoriesUpdate';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';
import { removeStoryCache } from '@/utils/documents/removeStoryCache';

jest.unmock('@/hooks/content/useStoriesUpdate');

jest.mock('@/api/stories/stories', () => ({
  StoriesRepository: {
    getStories: jest.fn(),
  },
}));

jest.mock('@/database', () => ({
  StoriesDB: {
    delete: jest.fn(),
    object: jest.fn(),
    objects: jest.fn(),
    update: jest.fn(),
    upsert: jest.fn(),
  },
}));

jest.mock('@/utils/documents/removeStoryCache', () => ({
  removeStoryCache: jest.fn(),
}));

describe('useStoriesUpdate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (selectStoryLocale as jest.Mock).mockImplementation(() => 'en');
    (selectRegion as jest.Mock).mockImplementation(() => null);
    (selectIncludeEnglishFallback as jest.Mock).mockImplementation(() => true);
  });

  const mockApiStories = [
    {
      author: 'Author 1',
      category_ids: [1],
      created_at_timestamp: '2023-01-01T00:00:00Z',
      description: 'Desc 1',
      description_large: 'Large Desc 1',
      full_cover_url: 'url1_full',
      id: 1,
      is_coming_soon: false,
      is_featuring: false,
      is_free: true,
      medium_cover_url: 'url1_med',
      name: 'Story 1',
      played_count: 10,
      revision: 1,
      small_cover_url: 'url1_small',
      updated_at_timestamp: '2023-01-02T00:00:00Z',
    },
    {
      author: 'Author 2',
      category_ids: [2],
      created_at_timestamp: '2023-02-01T00:00:00Z',
      description: 'Desc 2',
      description_large: 'Large Desc 2',
      full_cover_url: 'url2_full',
      id: 2,
      is_coming_soon: true,
      is_featuring: true,
      is_free: false,
      medium_cover_url: 'url2_med',
      name: 'Story 2',
      played_count: 20,
      revision: 2, // new revision
      small_cover_url: 'url2_small',
      updated_at_timestamp: '2023-02-02T00:00:00Z',
    },
  ];

  it('updates stories correctly', async () => {
    (StoriesRepository.getStories as jest.Mock).mockResolvedValue(mockApiStories);

    // Mock returning an existing story for ID 1 and 2
    (StoriesDB.object as jest.Mock).mockImplementation((id: number) => {
      if (id === 1) {
        return { id: 1, is_favorite: true, revision: 1 };
      }
      if (id === 2) {
        return { id: 2, is_favorite: false, revision: 1 };
      } // Will trigger cache remove
      return null;
    });

    (StoriesDB.upsert as jest.Mock).mockResolvedValue([null, []]);
    (StoriesDB.objects as jest.Mock).mockReturnValue([
      { id: 1, is_favorite: true, revision: 1 },
      { id: 2, is_favorite: false, revision: 1 },
      {
        full_cover_cached_name: '3.jpg',
        id: 3,
        is_favorite: true,
        revision: 1,
      },
    ]);

    const { result } = await renderHook(() => useStoriesUpdate(false));

    let error: any;

    await act(async () => {
      error = await result.current[1]();
    });

    expect(error).toBeNull();

    // Verify upsert was called with transformed dates
    const upsertCall = (StoriesDB.upsert as jest.Mock).mock.calls[0][0];
    expect(upsertCall).toHaveLength(2);
    expect(upsertCall[0].id).toBe(1);
    expect('is_favorite' in upsertCall[0]).toBe(false);
    expect(upsertCall[0].is_in_catalog).toBe(true);
    expect(upsertCall[0].created_at_timestamp).toBe(new Date('2023-01-01T00:00:00Z').getTime());

    // Verify cache removed for revision changed
    expect(removeStoryCache).toHaveBeenCalledWith({ id: 2, is_favorite: false, revision: 1 });
    expect(removeStoryCache).not.toHaveBeenCalledWith(
      expect.objectContaining({
        id: 3,
      }),
    );

    const hiddenStory = {
      full_cover_cached_name: '3.jpg',
      id: 3,
      is_favorite: true,
      is_in_catalog: true,
    };
    const hideUpdater = (StoriesDB.update as jest.Mock).mock.calls[0][1];

    expect(StoriesDB.update).toHaveBeenCalledWith([3], expect.any(Function), expect.any(Function));
    expect(StoriesDB.delete).not.toHaveBeenCalled();
    hideUpdater(hiddenStory);
    expect(hiddenStory.is_in_catalog).toBe(false);
    expect(hiddenStory.is_favorite).toBe(true);
    expect(hiddenStory.full_cover_cached_name).toBe('3.jpg');
  });

  it('skips initial load when loadInitially is false', async () => {
    await renderHook(() => useStoriesUpdate(false));

    expect(StoriesRepository.getStories).not.toHaveBeenCalled();
  });

  it('performs initial load when loadInitially is true', async () => {
    (StoriesRepository.getStories as jest.Mock).mockResolvedValue([]);
    (StoriesDB.upsert as jest.Mock).mockResolvedValue([null, []]);
    (StoriesDB.objects as jest.Mock).mockReturnValue([]);

    await renderHook(() => useStoriesUpdate(true));

    await act(async () => {
      await new Promise(setImmediate);
    });

    expect(StoriesRepository.getStories).toHaveBeenCalledTimes(1);
    expect(StoriesRepository.getStories).toHaveBeenCalledWith({
      fallback: 'en',
      locale: 'en',
      region: null,
    });
  });

  it('retries update on error when loadInitially is true', async () => {
    const errorMock = new Error('Test Error');
    (StoriesRepository.getStories as jest.Mock)
      .mockRejectedValueOnce(errorMock)
      .mockResolvedValueOnce([]); // Mock success on retry

    (StoriesDB.upsert as jest.Mock).mockResolvedValue([null, []]);
    (StoriesDB.objects as jest.Mock).mockReturnValue([]);

    await renderHook(() => useStoriesUpdate(true));

    // Wait for internal retry promise chain to settle
    await act(async () => {
      await new Promise(setImmediate);
      await new Promise(setImmediate);
      await new Promise(setImmediate);
    });

    expect(StoriesRepository.getStories).toHaveBeenCalledTimes(2);
  });

  it('discards a stale catalog response when a newer request is active', async () => {
    const resolvers: Array<(value: unknown) => void> = [];

    (StoriesRepository.getStories as jest.Mock).mockImplementation(
      () =>
        new Promise((resolve) => {
          resolvers.push(resolve);
        }),
    );
    (StoriesDB.upsert as jest.Mock).mockResolvedValue([null, []]);
    (StoriesDB.objects as jest.Mock).mockReturnValue([]);

    let storyLocale = 'en';
    let includeEnglishFallback = true;

    (selectStoryLocale as jest.Mock).mockImplementation(() => storyLocale);
    (selectRegion as jest.Mock).mockImplementation(() => 'DE');
    (selectIncludeEnglishFallback as jest.Mock).mockImplementation(() => includeEnglishFallback);

    const { rerender } = await renderHook(() => useStoriesUpdate(true));

    await act(async () => {
      await Promise.resolve();
    });

    storyLocale = 'de';
    includeEnglishFallback = false;
    await rerender({ locale: storyLocale });

    await act(async () => {
      await Promise.resolve();
    });

    await act(async () => {
      resolvers[0](mockApiStories);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(StoriesDB.upsert).not.toHaveBeenCalled();

    await act(async () => {
      resolvers[1]([{ ...mockApiStories[0], id: 8, locale: 'de' }]);
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(StoriesDB.upsert).toHaveBeenCalledTimes(1);
    expect((StoriesDB.upsert as jest.Mock).mock.calls[0][0][0].id).toBe(8);
    expect(StoriesRepository.getStories).toHaveBeenLastCalledWith({
      fallback: 'none',
      locale: 'de',
      region: 'DE',
    });
  });

  it('does not retry a failed request after the effect is disposed', async () => {
    let rejectRequest: (reason?: unknown) => void = () => undefined;

    (StoriesRepository.getStories as jest.Mock).mockImplementation(
      () =>
        new Promise((_resolve, reject) => {
          rejectRequest = reject;
        }),
    );
    (StoriesDB.upsert as jest.Mock).mockResolvedValue([null, []]);
    (StoriesDB.objects as jest.Mock).mockReturnValue([]);

    const { unmount } = await renderHook(() => useStoriesUpdate(true));

    await act(async () => {
      await Promise.resolve();
    });

    await unmount();

    await act(async () => {
      rejectRequest(new Error('stale failure'));
      await Promise.resolve();
      await Promise.resolve();
    });

    expect(StoriesRepository.getStories).toHaveBeenCalledTimes(1);
    expect(StoriesDB.upsert).not.toHaveBeenCalled();
  });
});
