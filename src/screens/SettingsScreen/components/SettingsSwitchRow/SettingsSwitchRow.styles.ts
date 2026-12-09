import { StyleSheet } from 'react-native';

import { MakeStylesProps } from '@/hooks/theme/useMakeStyles';

export const makeStyles = ({ colors, dh, fonts }: MakeStylesProps) =>
  StyleSheet.create({
    container: {
      alignItems: 'center',
      backgroundColor: colors.opacityWhite(0.05),
      borderRadius: dh(8),
      flexDirection: 'row',
      marginVertical: dh(8),
      padding: 16,
    },
    copy: {
      flex: 1,
      marginRight: 12,
    },
    subtitle: {
      ...fonts.size_13,
      color: colors.opacityWhite(0.6),
      marginTop: 4,
    },
    title: {
      ...fonts.size_16,
      color: colors.white,
    },
  });
