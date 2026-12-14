import { Switch, View } from 'react-native';

import { TextView } from '@/components/Primitives/TextView/TextView';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';
import { useTheme } from '@/hooks/theme/useTheme';

import { makeStyles } from './SettingsSwitchRow.styles';

interface SettingsSwitchRowProps {
  onValueChange: (value: boolean) => void;
  title: string;
  value: boolean;
  subtitle?: string;
  testID?: string;
}

export const SettingsSwitchRow = ({
  onValueChange,
  subtitle,
  testID,
  title,
  value,
}: SettingsSwitchRowProps) => {
  const styles = useMakeStyles(makeStyles);
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.copy}>
        <TextView style={styles.title} type='medium'>
          {title}
        </TextView>
        {!!subtitle && <TextView style={styles.subtitle}>{subtitle}</TextView>}
      </View>
      <Switch
        testID={testID}
        thumbColor={colors.white}
        value={value}
        trackColor={{
          false: colors.opacityWhite(0.2),
          true: colors.pink,
        }}
        onValueChange={onValueChange}
      />
    </View>
  );
};
