import { PressableView } from '@/components/Primitives/PressableView/PressableView';
import { TextView } from '@/components/Primitives/TextView/TextView';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';
import { useAppLocalization } from '@/localization/useAppLocalization';

import { makeStyles } from './LanguagePill.styles';

interface LanguagePillProps {
  label: string;
  onPress: () => void;
}

export const LanguagePill = ({ label, onPress }: LanguagePillProps) => {
  const styles = useMakeStyles(makeStyles);
  const { localize } = useAppLocalization();

  return (
    <PressableView
      accessibilityHint={localize('settings', 'storyLanguage')}
      accessibilityLabel={localize('settings', 'storyLanguage')}
      accessibilityRole='button'
      style={styles.pill}
      testID='language-pill-button'
      onPress={onPress}
    >
      <TextView style={styles.label} type='bold'>
        {label}
      </TextView>
    </PressableView>
  );
};
