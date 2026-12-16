import { useCallback, useEffect, useState } from 'react';
import { Modal, ScrollView, Switch, View } from 'react-native';

import { StoriesRepository } from '@/api/stories/stories';
import { LanguageOption } from '@/api/stories/stories.types';
import { Icons } from '@/assets/icons/Icons';
import { PressableView } from '@/components/Primitives/PressableView/PressableView';
import { TextView } from '@/components/Primitives/TextView/TextView';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';
import { useTheme } from '@/hooks/theme/useTheme';
import { useAppDispatch } from '@/hooks/useAppDispatch';
import { useAppSelector } from '@/hooks/useAppSelector';
import {
  STATIC_LANGUAGE_OPTIONS,
  asStoryLocale,
  selectedLanguageCode,
  toBaseLanguage,
} from '@/localization/storyLanguage';
import { useAppLocalization } from '@/localization/useAppLocalization';
import {
  selectIncludeEnglishFallback,
  selectRegion,
  selectStoryLocale,
} from '@/store/user/user.selector';
import { setIncludeEnglishFallback, setStoryLocale } from '@/store/user/user.slice';

import { makeStyles } from './LanguagePickerModal.styles';

interface LanguageOptionRowProps {
  isSelected: boolean;
  language: LanguageOption;
  onSelect: (code: string) => void;
}

const LanguageOptionRow = ({ isSelected, language, onSelect }: LanguageOptionRowProps) => {
  const styles = useMakeStyles(makeStyles);

  const handlePress = useCallback(() => {
    onSelect(language.code);
  }, [language.code, onSelect]);

  return (
    <PressableView
      accessible
      accessibilityRole='button'
      accessibilityState={{ selected: isSelected }}
      style={styles.row}
      testID={`language-option-${language.code}`}
      onPress={handlePress}
    >
      <View style={styles.copy}>
        <TextView style={styles.nativeName} type='bold'>
          {language.native_name}
        </TextView>
        {language.english_name !== language.native_name && (
          <TextView style={styles.englishName}>{language.english_name}</TextView>
        )}
      </View>
      {isSelected && <Icons.Check />}
    </PressableView>
  );
};

interface LanguagePickerModalProps {
  onClose: () => void;
  visible: boolean;
}

export const LanguagePickerModal = ({ onClose, visible }: LanguagePickerModalProps) => {
  const styles = useMakeStyles(makeStyles);
  const { colors } = useTheme();
  const { localize } = useAppLocalization();
  const dispatch = useAppDispatch();
  const region = useAppSelector(selectRegion);
  const storyLocale = asStoryLocale(useAppSelector(selectStoryLocale));
  const includeEnglishFallback = useAppSelector(selectIncludeEnglishFallback) ?? true;
  const [languages, setLanguages] = useState<LanguageOption[]>(STATIC_LANGUAGE_OPTIONS);

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    let cancelled = false;

    StoriesRepository.getLanguages(region)
      .then((nextLanguages) => {
        if (!cancelled && nextLanguages.length > 0) {
          setLanguages(nextLanguages);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLanguages(STATIC_LANGUAGE_OPTIONS);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [region, visible]);

  const activeCode = selectedLanguageCode(languages, storyLocale);
  const showEnglishFallback = toBaseLanguage(storyLocale) !== 'en';

  const handleSelect = useCallback(
    (code: string) => {
      dispatch(setStoryLocale(code));
    },
    [dispatch],
  );

  const handleFallbackChange = useCallback(
    (value: boolean) => {
      dispatch(setIncludeEnglishFallback(value));
    },
    [dispatch],
  );

  if (!visible) {
    return null;
  }

  return (
    <Modal transparent animationType='fade' visible={visible} onRequestClose={onClose}>
      <PressableView
        accessible
        accessibilityHint={localize('settings', 'storyLanguage')}
        accessibilityLabel={localize('common', 'close')}
        accessibilityRole='button'
        style={styles.backdrop}
        testID='language-picker-backdrop'
        onPress={onClose}
      />
      <View style={styles.sheet} testID='language-picker-modal'>
        <TextView style={styles.title} type='bold'>
          {localize('settings', 'language')}
        </TextView>

        <ScrollView style={styles.list}>
          {languages.map((language) => (
            <LanguageOptionRow
              key={language.code}
              isSelected={language.code === activeCode}
              language={language}
              onSelect={handleSelect}
            />
          ))}
        </ScrollView>

        {showEnglishFallback && (
          <View style={styles.fallbackRow}>
            <View style={styles.copy}>
              <TextView style={styles.nativeName} type='medium'>
                {localize('settings', 'includeEnglishStories')}
              </TextView>
              <TextView style={styles.englishName}>
                {localize('settings', 'includeEnglishStoriesSubtitle')}
              </TextView>
            </View>
            <Switch
              testID='language-picker-fallback-switch'
              thumbColor={colors.white}
              value={includeEnglishFallback}
              trackColor={{
                false: colors.opacityWhite(0.2),
                true: colors.pink,
              }}
              onValueChange={handleFallbackChange}
            />
          </View>
        )}
      </View>
    </Modal>
  );
};
