import { StyleSheet } from 'react-native';

import { MakeStylesProps } from '@/hooks/theme/useMakeStyles';

export const makeStyles = ({ colors, dh, fonts, horizontalPadding, insets }: MakeStylesProps) =>
  StyleSheet.create({
    backdrop: {
      ...StyleSheet.absoluteFill,
      backgroundColor: colors.opacityBlack(0.55),
    },
    copy: {
      flex: 1,
    },
    englishName: {
      ...fonts.size_13,
      color: colors.opacityWhite(0.6),
      marginTop: 2,
    },
    fallbackRow: {
      alignItems: 'center',
      borderTopColor: colors.opacityWhite(0.1),
      borderTopWidth: 1,
      flexDirection: 'row',
      paddingTop: dh(16),
    },
    list: {
      maxHeight: dh(360),
    },
    nativeName: {
      ...fonts.size_16,
      color: colors.white,
    },
    row: {
      alignItems: 'center',
      flexDirection: 'row',
      paddingVertical: dh(12),
    },
    sheet: {
      backgroundColor: colors.lightPurple,
      borderRadius: 16,
      bottom: insets.bottom + dh(24),
      left: horizontalPadding,
      padding: dh(20),
      position: 'absolute',
      right: horizontalPadding,
    },
    title: {
      ...fonts.size_20,
      color: colors.white,
      marginBottom: dh(8),
    },
  });
