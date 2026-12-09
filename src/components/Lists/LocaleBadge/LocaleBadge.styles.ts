import { StyleSheet } from 'react-native';

import { MakeStylesProps } from '@/hooks/theme/useMakeStyles';

export const makeStyles = ({ colors, fonts }: MakeStylesProps) =>
  StyleSheet.create({
    badge: {
      backgroundColor: colors.opacityBlack(0.45),
      borderRadius: 8,
      left: 8,
      paddingHorizontal: 6,
      paddingVertical: 2,
      position: 'absolute',
      top: 8,
    },
    label: {
      ...fonts.size_11,
      color: colors.white,
    },
  });
