import React from 'react';
import { TouchableOpacity } from 'react-native';

import { TextView } from '@/components/Primitives/TextView/TextView';
import { useMakeStyles } from '@/hooks/theme/useMakeStyles';

import { makeStyles } from './MenuItem.styles';

interface MenuItemProps {
  icon: React.ReactElement;
  title: string;
  onPress?: () => void;
  testID?: string;
  value?: string;
}

export const MenuItem = ({ icon, onPress, testID, title, value }: MenuItemProps) => {
  const styles = useMakeStyles(makeStyles);

  return (
    <TouchableOpacity style={styles.container} testID={testID} onPress={onPress}>
      {icon}

      <TextView style={styles.title} type='medium'>
        {title}
      </TextView>
      {!!value && (
        <TextView numberOfLines={1} style={styles.value}>
          {value}
        </TextView>
      )}
    </TouchableOpacity>
  );
};
