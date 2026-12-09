import RNFS from 'react-native-fs';

import { SANDBOX } from '@/constants/common';
import { StorySchema } from '@/database/schema/stories/types';

const isMissingFileError = (error: unknown) => {
  const { code, message } = (error ?? {}) as { code?: string; message?: string };

  return code === 'ENOENT' || Boolean(message && /file does not exist|no such file/i.test(message));
};

const removeCachedFile = async (path: string) => {
  try {
    if (!(await RNFS.exists(path))) {
      return;
    }

    await RNFS.unlink(path);
  } catch (error) {
    if (isMissingFileError(error)) {
      return;
    }

    throw error;
  }
};

export const removeStoryCache = async (story: StorySchema) => {
  const paths = [
    story.full_cover_cached_name
      ? `file://${SANDBOX.DOCUMENTS.FULL_COVER}/${story.full_cover_cached_name}`
      : null,
    story.medium_cover_cached_name
      ? `file://${SANDBOX.DOCUMENTS.MEDIUM_PREVIEW}/${story.medium_cover_cached_name}`
      : null,
    story.small_cover_cached_name
      ? `file://${SANDBOX.DOCUMENTS.SMALL_PREVIEW}/${story.small_cover_cached_name}`
      : null,
  ].filter((path): path is string => path !== null);

  await Promise.all(paths.map((path) => removeCachedFile(path)));
};
