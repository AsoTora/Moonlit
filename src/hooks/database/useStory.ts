import { useState, useEffect } from 'react';

import { ObjectChangeCallback } from 'realm';

import { StoriesDB } from '@/database';
import { StorySchema } from '@/database/schema/stories/types';

import { useMutableValue } from '../useMutableValue';

function isLiveStory(item: StorySchema | null | undefined): item is StorySchema {
  if (!item) {
    return false;
  }

  const realmObject = item as StorySchema & { isValid?: () => boolean };

  if (typeof realmObject.isValid === 'function') {
    return realmObject.isValid();
  }

  return true;
}

export function useStory(
  storyId: number,
  propsToWatch?: Array<keyof StorySchema>,
): [StorySchema | undefined | null, number] {
  const initialStory = StoriesDB.object(storyId);
  const [story, setStory] = useState<StorySchema | null>(
    isLiveStory(initialStory) ? initialStory : null,
  );

  const [storyVersion, setStoryVersion] = useState(0);
  const storyVersionRef = useMutableValue(storyVersion);

  useEffect(() => {
    const item = StoriesDB.object(storyId);

    if (!isLiveStory(item)) {
      setStory(null);
      return undefined;
    }

    setStory(item);
    setStoryVersion(storyVersionRef.current + 1);

    const listener: ObjectChangeCallback<StorySchema> = (
      nextStory,
      { changedProperties, deleted },
    ) => {
      if (deleted || !isLiveStory(nextStory)) {
        setStory(null);
        setStoryVersion(storyVersionRef.current + 1);
        return;
      }

      const isAnythingChanged = !!changedProperties.length;

      if (isAnythingChanged) {
        setStoryVersion(storyVersionRef.current + 1);
        setStory(nextStory);
      }
    };

    StoriesDB.performAfterTransactionComplete(() => item.addListener(listener, propsToWatch));

    return () => {
      if (isLiveStory(item)) {
        item.removeListener(listener);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storyId]);

  return [isLiveStory(story) ? story : null, storyVersion];
}
