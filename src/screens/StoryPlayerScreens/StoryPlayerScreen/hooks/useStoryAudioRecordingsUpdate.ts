import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { AxiosError } from 'axios';

import { StoriesRepository } from '@/api/stories/stories';
import { AudioRecordingsDB } from '@/database';
import { AudioRecordingSchema } from '@/database/schema/audioRecordings/types';
import { useAppSelector } from '@/hooks/useAppSelector';
import { toStoryCatalogQuery } from '@/localization/storyLanguage';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';

const latestAudioRequestByStory = new Map<number, number>();
let latestAudioRequestSeq = 0;

const nextAudioRequestId = (storyId: number) => {
  latestAudioRequestSeq += 1;
  latestAudioRequestByStory.set(storyId, latestAudioRequestSeq);
  return latestAudioRequestSeq;
};

export function useStoryAudioRecordingsUpdate(
  storyId: number,
): [boolean, () => Promise<AxiosError | null>] {
  const [isLoading, setIsLoading] = useState(false);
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

  const runAudioRecordingsUpdate = useCallback(
    async (requestId: number) => {
      const isOwnRequest = () => mountedRef.current && requestId === activeRequestIdRef.current;
      const isActive = () => isOwnRequest() && requestId === latestAudioRequestByStory.get(storyId);
      let error: AxiosError | null = null;

      if (!isActive()) {
        return null;
      }

      try {
        setIsLoading(true);
        const audioRecordings = await StoriesRepository.getAudioRecordings(storyId, catalogQuery);

        if (!isActive()) {
          return null;
        }

        const formattedAudioRecordings: Array<AudioRecordingSchema> = [];
        const audioRecordingsIdsSet = new Set<number>();

        for (let i = 0; i < audioRecordings.length; i++) {
          const audioRecording = audioRecordings[i];

          const { created_at_timestamp, id, updated_at_timestamp } = audioRecording;

          const createdDate = new Date(created_at_timestamp);
          const updatedDate = new Date(updated_at_timestamp);

          const formattedAudioRecording = {
            audio_url: audioRecording.audio_url,
            cover_url: audioRecording.voices.cover_url,
            created_at_timestamp: createdDate.getTime(),
            duration: audioRecording.duration,
            id: audioRecording.id,
            is_free: audioRecording.voices.is_free,
            locale: audioRecording.locale || catalogQuery.locale,
            name: audioRecording.name,
            size: audioRecording.size,
            story_id: audioRecording.story_id,
            updated_at_timestamp: updatedDate.getTime(),
            voice_id: audioRecording.voices.id,
            voice_name: audioRecording.voices.name,
          };

          formattedAudioRecordings.push(formattedAudioRecording);
          audioRecordingsIdsSet.add(id);
        }

        if (!isActive()) {
          return null;
        }

        const [, notUpserted] = await AudioRecordingsDB.upsert(formattedAudioRecordings, isActive);

        if (!isActive()) {
          return null;
        }

        if (notUpserted.length) {
          notUpserted.forEach(({ err }) => console.error(err));
        }

        const audioRecordingIdsToRemove: Array<number> = [];
        const allAudioRecordings = AudioRecordingsDB.objects().filtered(`story_id = '${storyId}'`);

        for (let i = 0; i < allAudioRecordings.length; i++) {
          const audioRecording = allAudioRecordings[i];

          if (!audioRecordingsIdsSet.has(audioRecording.id)) {
            audioRecordingIdsToRemove.push(audioRecording.id);
          }
        }

        if (isActive()) {
          AudioRecordingsDB.delete(audioRecordingIdsToRemove, isActive);
        }
      } catch (err) {
        console.error(err);

        if (isActive()) {
          error = err as AxiosError;
        }
      } finally {
        if (isOwnRequest()) {
          setIsLoading(false);
        }
      }

      return isActive() ? error : null;
    },
    [catalogQuery, storyId],
  );

  const updateAudioRecordings = useCallback(() => {
    const requestId = nextAudioRequestId(storyId);
    activeRequestIdRef.current = requestId;
    return runAudioRecordingsUpdate(requestId);
  }, [runAudioRecordingsUpdate, storyId]);

  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;
      activeRequestIdRef.current += 1;
    };
  }, []);

  useEffect(() => {
    let disposed = false;
    const requestId = nextAudioRequestId(storyId);
    activeRequestIdRef.current = requestId;

    runAudioRecordingsUpdate(requestId).then((error) => {
      if (
        disposed ||
        requestId !== activeRequestIdRef.current ||
        requestId !== latestAudioRequestByStory.get(storyId) ||
        !error
      ) {
        return;
      }

      const retryId = nextAudioRequestId(storyId);
      activeRequestIdRef.current = retryId;
      runAudioRecordingsUpdate(retryId);
    });

    return () => {
      disposed = true;
      activeRequestIdRef.current += 1;
    };
  }, [
    catalogQuery.fallback,
    catalogQuery.locale,
    catalogQuery.region,
    runAudioRecordingsUpdate,
    storyId,
  ]);

  return [isLoading, updateAudioRecordings];
}
