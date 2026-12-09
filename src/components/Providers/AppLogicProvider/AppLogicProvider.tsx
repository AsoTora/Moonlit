import { JSX, useEffect } from 'react';
import { ViewProps } from 'react-native';

import { useStoriesUpdate } from '@/hooks/content/useStoriesUpdate';
import { useAdaptyInit } from '@/hooks/useAdaptyInit';
import { useAppSelector } from '@/hooks/useAppSelector';
import { usePaywallBootstrap } from '@/hooks/usePaywallBootstrap';
import { setAppLanguage } from '@/localization/storyLanguage';
import { selectStoryLocale } from '@/store/user/user.selector';

import { useCreateSandboxFolders } from './hooks/useDownloadStoriesPreviews/useCreateSandboxFolders';
import { useDownloadStoriesPreviews } from './hooks/useDownloadStoriesPreviews/useDownloadStoriesPreviews';
import { useLogAppLaunch } from './hooks/useLogAppLaunch';

export const AppLogicProvider = ({ children }: ViewProps) => {
  const storyLocale = useAppSelector(selectStoryLocale);
  const areFoldersCreated = useCreateSandboxFolders();
  useDownloadStoriesPreviews(areFoldersCreated);
  useLogAppLaunch();
  useStoriesUpdate();

  useEffect(() => {
    if (storyLocale) {
      setAppLanguage(storyLocale);
    }
  }, [storyLocale]);
  useAdaptyInit();
  usePaywallBootstrap();

  return children as JSX.Element;
};
