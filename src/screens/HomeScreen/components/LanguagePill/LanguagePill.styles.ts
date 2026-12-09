import { StyleSheet } from 'react-native';

import { MakeStylesProps } from '@/hooks/theme/useMakeStyles';

export const LANGUAGE_PILL_WIDTH = 48;

export const makeStyles = ({ colors, fonts }: MakeStylesProps) =>
  StyleSheet.create({
    label: {
      ...fonts.size_12,
      color: colors.white,
    },
    pill: {
      alignItems: 'center',
      backgroundColor: colors.opacityWhite(0.16),
      borderColor: colors.opacityWhite(0.2),
      borderRadius: 8,
      borderWidth: 1,
      height: 48,
      justifyContent: 'center',
      marginLeft: 8,
      width: LANGUAGE_PILL_WIDTH,
    },
  });
