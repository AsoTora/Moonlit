import { useCallback, useState } from 'react';
import { Linking, View } from 'react-native';

import { useFocusEffect } from '@react-navigation/native';
import { openComposer } from 'react-native-email-link';
import InAppReview from 'react-native-in-app-review';
import LinearGradient from 'react-native-linear-gradient';

import { Icons } from '@/assets/icons/Icons';
import { LanguagePickerModal } from '@/components/LanguagePickerModal/LanguagePickerModal';
import { TextView } from '@/components/Primitives/TextView/TextView';
import {
  GOOGLE_PLAY_SUBSCRIPTIONS_LINK,
  IS_ANDROID,
  STORE_LINK,
  SUPPORT_EMAIL,
} from '@/constants/common';
import { useWebPagesNavigation } from '@/hooks/navigation/useWebPagesNavigation';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';
import { useTheme } from '@/hooks/theme/useTheme';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import { useDevMode } from '@/hooks/useDevMode';
import { asStoryLocale, languageDisplayName, toBaseLanguage } from '@/localization/storyLanguage';
import { useAppLocalization } from '@/localization/useAppLocalization';
import { AnalyticsService } from '@/services/analytics/analytics';
import { getStorageData, storage } from '@/services/storage/storage';
import { StorageKeys } from '@/services/storage/storage.constants';
import {
  selectIncludeEnglishFallback,
  selectIsFullVersion,
  selectStoryLocale,
} from '@/store/user/user.selector';
import { setIncludeEnglishFallback } from '@/store/user/user.slice';

import { MenuItem } from './components/MenuItem/MenuItem';
import { PromotionBanner } from './components/PromotionBanner/PromotionBanner';
import { SettingsSwitchRow } from './components/SettingsSwitchRow/SettingsSwitchRow';
import { makeStyles } from './SettingsScreen.styles';

export const SettingsScreen = () => {
  const styles = useMakeStyles(makeStyles);
  const { colors } = useTheme();

  const dispatch = useAppDispatch();
  const isFullVersion = useAppSelector(selectIsFullVersion);
  const storyLocale = asStoryLocale(useAppSelector(selectStoryLocale));
  const includeEnglishFallback = useAppSelector(selectIncludeEnglishFallback) ?? true;
  const [isLanguagePickerVisible, setIsLanguagePickerVisible] = useState(false);
  const showEnglishFallback = toBaseLanguage(storyLocale) !== 'en';

  const { openPrivacyPolicy, openTermsOfService } = useWebPagesNavigation();
  const { onDevModePress, renderDevModeDialog } = useDevMode();
  const { localize } = useAppLocalization();

  const handleHelpAndSupportPress = useCallback(() => {
    openComposer({
      defaultEmailLabel: 'Mail',
      to: SUPPORT_EMAIL,
    }).catch((error: Error) => {
      if (error?.message === 'No email apps available') {
        Linking.openURL('https://apps.apple.com/app/mail/id1108187098');
      }
    });
  }, []);

  const handleRateAppPress = useCallback(() => {
    if (getStorageData().isReviewAsked) {
      Linking.openURL(STORE_LINK);
    } else {
      InAppReview.RequestInAppReview()
        .then(
          (reviewShown) => {
            if (!reviewShown) {
              Linking.openURL(STORE_LINK);
            }
          },
          () => {
            Linking.openURL(STORE_LINK);
          },
        )
        .catch(() => {
          Linking.openURL(STORE_LINK);
        })
        .finally(() => {
          storage.set(StorageKeys.isReviewAsked, true);
        });
    }
  }, []);

  const handleOpenLanguagePicker = useCallback(() => {
    setIsLanguagePickerVisible(true);
  }, []);

  const handleCloseLanguagePicker = useCallback(() => {
    setIsLanguagePickerVisible(false);
  }, []);

  const handleEnglishFallbackChange = useCallback(
    (value: boolean) => {
      dispatch(setIncludeEnglishFallback(value));
    },
    [dispatch],
  );

  const handleManageSubscriptionPress = useCallback(() => {
    if (IS_ANDROID) {
      Linking.openURL(GOOGLE_PLAY_SUBSCRIPTIONS_LINK);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      AnalyticsService.logSettingsViewEvent();
    }, []),
  );

  return (
    <LinearGradient
      angle={180}
      colors={[colors.purple, colors.darkPurple]}
      locations={[0, 1]}
      style={styles.gradient}
    >
      <View style={styles.screen}>
        <TextView style={styles.title} type='bold' onPress={onDevModePress}>
          {localize('settings', 'title')}
        </TextView>

        {!isFullVersion && <PromotionBanner />}

        <MenuItem
          icon={<Icons.Info />}
          testID='settings-story-language-row'
          title={localize('settings', 'storyLanguage')}
          value={languageDisplayName(storyLocale)}
          onPress={handleOpenLanguagePicker}
        />

        {showEnglishFallback && (
          <SettingsSwitchRow
            subtitle={localize('settings', 'includeEnglishStoriesSubtitle')}
            testID='settings-include-english-switch'
            title={localize('settings', 'includeEnglishStories')}
            value={includeEnglishFallback}
            onValueChange={handleEnglishFallbackChange}
          />
        )}

        {isFullVersion && IS_ANDROID && (
          <MenuItem
            icon={<Icons.FilledStar />}
            title={localize('settings', 'manageYourSubscription')}
            onPress={handleManageSubscriptionPress}
          />
        )}

        <MenuItem
          icon={<Icons.Info />}
          title={localize('settings', 'contactUs')}
          onPress={handleHelpAndSupportPress}
        />
        <MenuItem
          icon={<Icons.Doc />}
          title={localize('settings', 'termsOfService')}
          onPress={openTermsOfService}
        />
        <MenuItem
          icon={<Icons.Privacy />}
          title={localize('settings', 'privacyPolicy')}
          onPress={openPrivacyPolicy}
        />

        <View style={styles.separator} />

        <MenuItem
          icon={<Icons.Star />}
          title={localize('settings', 'rateApp')}
          onPress={handleRateAppPress}
        />

        {renderDevModeDialog()}
        <LanguagePickerModal
          visible={isLanguagePickerVisible}
          onClose={handleCloseLanguagePicker}
        />
      </View>
    </LinearGradient>
  );
};
