import React from 'react';
import { View } from 'react-native';
import { useSettings } from '../context/settings';

/** Temple-style divider: gold line — diamond — gold line */
export function Ornament({ width = '70%' }: { width?: `${number}%` | number }) {
  const { colors } = useSettings();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'center', width, marginVertical: 10 }}>
      <View style={{ flex: 1, height: 1.5, backgroundColor: colors.gold, opacity: 0.8 }} />
      <View style={{ width: 9, height: 9, marginHorizontal: 8, backgroundColor: colors.primary, transform: [{ rotate: '45deg' }] }} />
      <View style={{ width: 5, height: 5, marginRight: 8, backgroundColor: colors.gold, transform: [{ rotate: '45deg' }] }} />
      <View style={{ flex: 1, height: 1.5, backgroundColor: colors.gold, opacity: 0.8 }} />
    </View>
  );
}
