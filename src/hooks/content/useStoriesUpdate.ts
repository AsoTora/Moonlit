import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { AxiosError } from 'axios';

import { StoriesRepository } from '@/api/stories/stories';
import { StoriesDB } from '@/database';
import { StorySchema } from '@/database/schema/stories/types';
import { useAppSelector } from '@/hooks/useAppSelector';
import { toStoryCatalogQuery } from '@/localization/storyLanguage';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';
import { removeStoryCache } from '@/utils/documents/removeStoryCache';

let latestStoriesRequestId = 0;

export function useStoriesUpdate(
  loadInitially = true,
): [boolean, () => Promise<AxiosError | null>] {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const skipInitialLoadRef = useRef(!loadInitially);
  const mountedRef = useRef(true);
  const activeRequestIdRef = useRef(0);
  const includeEnglishFallback = useAppSelector(selectIncludeEnglishFallback);
  const region = useAppSelector(selectRegion);
  const storyLocale = useAppSelector(selectStoryLocale);
  const catalogQuery = useMemo(
    () =>
      toStoryCatalogQuery({
        includeEnglishFallback,
        region,
        storyLocale,
      }),
    [includeEnglishFallback, region, storyLocale],
  );

  const runStoriesUpdate = useCallback(
    async (requestId: number) => {
      const isOwnRequest = () => mountedRef.current && requestId === activeRequestIdRef.current;
      const isActive = () => isOwnRequest() && requestId === latestStoriesRequestId;
      let error: AxiosError | null = null;

      if (!isActive()) {
        return null;
      }

      try {
        setIsRefreshing(true);
        const stories = await StoriesRepository.getStories(catalogQuery);

        if (!isActive()) {
          return null;
        }

        const formattedStories: StorySchema[] = [];
        const storiesIdsSet = new Set<number>();
        const storiesToClearCache: StorySchema[] = [];

        for (let i = 0; i < stories.length; i++) {
          const story = stories[i];

          const { created_at_timestamp, id, revision, updated_at_timestamp } = story;

          const currentStory = StoriesDB.object(id);
          const isRevisionChanged = currentStory && revision > currentStory.revision;

          const createdDate = new Date(created_at_timestamp);
          const updatedDate = new Date(updated_at_timestamp);

          const formattedStory = {
            author: story.author,
            category_ids: story.category_ids,
            created_at_timestamp: createdDate.getTime(),
            description: story.description,
            description_large: story.description_large,
            full_cover_url: story.full_cover_url,
            id: story.id,
            is_coming_soon: story.is_coming_soon ?? false,
            is_fallback: story.is_fallback ?? false,
            is_featuring: story.is_featuring,
            is_free: story.is_free,
            is_in_catalog: true,
            locale: story.locale ?? null,
            medium_cover_url: story.medium_cover_url,
            name: story.name,
            played_count: story.played_count,
            revision: story.revision,
            small_cover_url: story.small_cover_url,
            type: 1,
            updated_at_timestamp: updatedDate.getTime(),
          } as StorySchema;

          if (isRevisionChanged && currentStory) {
            formattedStory.full_cover_cached_name = null;
            formattedStory.medium_cover_cached_name = null;
            formattedStory.small_cover_cached_name = null;
            storiesToClearCache.push(currentStory);
          }

          formattedStories.push(formattedStory);
          storiesIdsSet.add(story.id);
        }

        if (!isActive()) {
          return null;
        }

        for (let i = 0; i < storiesToClearCache.length; i++) {
          await removeStoryCache(storiesToClearCache[i]);

          if (!isActive()) {
            return null;
          }
        }

        const [, notUpserted] = await StoriesDB.upsert(formattedStories, isActive);

        if (!isActive()) {
          return null;
        }

        if (notUpserted.length) {
          notUpserted.forEach(({ err }) => console.error(err));
        }

        const storyIdsToHide: Array<number> = [];
        const allStories = StoriesDB.objects();

        for (let i = 0; i < allStories.length; i++) {
          const story = allStories[i];

          if (!storiesIdsSet.has(story.id)) {
            storyIdsToHide.push(story.id);
          }
        }

        if (storyIdsToHide.length && isActive()) {
          StoriesDB.update(
            storyIdsToHide,
            (story) => {
              story.is_in_catalog = false;
            },
            isActive,
          );
        }
      } catch (err) {
        console.log((err as AxiosError).request);
        console.error(err);

        if (isActive()) {
          error = err as AxiosError;
        }
      } finally {
        if (isOwnRequest()) {
          setIsRefreshing(false);
        }
      }

      return isActive() ? error : null;
    },
    [catalogQuery],
  );

  const updateStories = useCallback(() => {
    latestStoriesRequestId += 1;
    activeRequestIdRef.current = latestStoriesRequestId;
    return runStoriesUpdate(latestStoriesRequestId);
  }, [runStoriesUpdate]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      activeRequestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    if (skipInitialLoadRef.current) {
      skipInitialLoadRef.current = false;
      return () => {
        activeRequestIdRef.current += 1;
      };
    }

    let disposed = false;
    latestStoriesRequestId += 1;
    const requestId = latestStoriesRequestId;
    activeRequestIdRef.current = requestId;

    runStoriesUpdate(requestId).then((error) => {
      if (
        disposed ||
        requestId !== activeRequestIdRef.current ||
        requestId !== latestStoriesRequestId ||
        !error
      ) {
        return;
      }

      latestStoriesRequestId += 1;
      activeRequestIdRef.current = latestStoriesRequestId;
      runStoriesUpdate(latestStoriesRequestId);
    });

    return () => {
      disposed = true;
      activeRequestIdRef.current += 1;
    };
  }, [
    catalogQuery.fallback,
    catalogQuery.locale,
    catalogQuery.region,
    loadInitially,
    runStoriesUpdate,
  ]);

  return [isRefreshing, updateStories];
}
