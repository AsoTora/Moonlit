import { View } from 'react-native';

import { TextView } from '@/components/Primitives/TextView/TextView';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';
import { toFallbackBadgeLabel } from '@/localization/storyLanguage';
import { useAppLocalization } from '@/localization/useAppLocalization';

import { makeStyles } from './LocaleBadge.styles';

interface LocaleBadgeProps {
  locale?: string | null;
}

export const LocaleBadge = ({ locale }: LocaleBadgeProps) => {
  const styles = useMakeStyles(makeStyles);
  const { localize } = useAppLocalization();
  const label = toFallbackBadgeLabel(locale, localize('stories', 'fallbackBadge'));

  return (
    <View style={styles.badge} testID='story-locale-badge'>
      <TextView style={styles.label} type='bold'>
        {label}
      </TextView>
    </View>
  );
};
