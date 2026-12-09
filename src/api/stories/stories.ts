import { SERVER_URL } from '@/constants/common';
import { NetworkClient } from '@/services/networkClient/networkClient';

import {
  GetAudioRecordingsResponse,
  GetLanguagesResponse,
  GetStoriesResponse,
  StoryCatalogParams,
} from './stories.types';

const networkClient = new NetworkClient({
  baseURL: SERVER_URL,
});

export function buildStoryRequestParams(
  params?: StoryCatalogParams & { storyId?: number },
): Record<string, string | number> | undefined {
  if (!params) {
    return undefined;
  }

  const query: Record<string, string | number> = {};

  if (params.fallback) {
    query.fallback = params.fallback;
  }

  if (params.locale) {
    query.locale = params.locale;
  }

  if (params.region) {
    query.region = params.region;
  }

  if (params.storyId !== undefined) {
    query.storyId = params.storyId;
  }

  return Object.keys(query).length > 0 ? query : undefined;
}

export const StoriesRepository = {
  getAudioRecordings: async (storyId: number, params?: StoryCatalogParams) => {
    const response = await networkClient.instance.get<GetAudioRecordingsResponse>(
      'audio_recordings',
      {
        params: buildStoryRequestParams({ ...params, storyId }),
      },
    );

    return response.data.data;
  },

  getLanguages: async (region?: string | null) => {
    const response = await networkClient.instance.get<GetLanguagesResponse>('languages', {
      params: buildStoryRequestParams(region ? { region } : undefined),
    });

    return response.data.data;
  },

  getStories: async (params?: StoryCatalogParams) => {
    const response = await networkClient.instance.get<GetStoriesResponse>('stories', {
      params: buildStoryRequestParams(params),
    });

    return response.data.data;
  },

  playNotify: async (storyId: number) => {
    const response = await networkClient.instance.post('playNotify', null, {
      params: {
        storyId,
      },
    });

    return response.data;
  },
};
