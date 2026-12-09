import { NetworkClient } from '@/services/networkClient/networkClient';

import { StoriesRepository } from '../stories';

jest.mock('@/services/networkClient/networkClient', () => ({
  NetworkClient: jest.fn().mockImplementation(() => ({
    instance: {
      get: jest.fn(),
      post: jest.fn(),
    },
  })),
}));

const client = () =>
  (NetworkClient as unknown as jest.Mock).mock.results[0].value.instance as {
    get: jest.Mock;
  };

describe('StoriesRepository language params', () => {
  beforeEach(() => {
    client().get.mockReset();
    client().get.mockResolvedValue({ data: { data: [] } });
  });

  it('sends locale, region, and fallback for the story catalog', async () => {
    await StoriesRepository.getStories({
      fallback: 'none',
      locale: 'es-MX',
      region: 'MX',
    });

    expect(client().get).toHaveBeenCalledWith('stories', {
      params: {
        fallback: 'none',
        locale: 'es-MX',
        region: 'MX',
      },
    });
  });

  it('omits a null region from the story catalog request', async () => {
    await StoriesRepository.getStories({ fallback: 'en', locale: 'en', region: null });

    expect(client().get).toHaveBeenCalledWith('stories', {
      params: {
        fallback: 'en',
        locale: 'en',
      },
    });
  });

  it('sends storyId with locale params for audio recordings', async () => {
    await StoriesRepository.getAudioRecordings(12, {
      fallback: 'en',
      locale: 'de',
      region: 'DE',
    });

    expect(client().get).toHaveBeenCalledWith('audio_recordings', {
      params: {
        fallback: 'en',
        locale: 'de',
        region: 'DE',
        storyId: 12,
      },
    });
  });

  it('requests languages for a region and returns the payload', async () => {
    const languages = [
      {
        code: 'pl',
        english_name: 'Polish',
        fallback_code: 'en',
        language: 'pl',
        native_name: 'Polski',
        region: 'PL',
        story_count: 4,
      },
    ];
    client().get.mockResolvedValue({ data: { data: languages } });

    await expect(StoriesRepository.getLanguages('PL')).resolves.toEqual(languages);
    expect(client().get).toHaveBeenCalledWith('languages', {
      params: { region: 'PL' },
    });
  });

  it('requests languages without a region when none is provided', async () => {
    await StoriesRepository.getLanguages(null);

    expect(client().get).toHaveBeenCalledWith('languages', {
      params: undefined,
    });
  });
});
