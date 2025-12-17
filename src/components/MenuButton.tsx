import React from 'react';
import {StyleSheet, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  onPress: () => void;
};

export default function MenuButton({onPress}: Props) {
  const {colors} = useTheme();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.7} style={styles.container}>
      <View style={[styles.bar, {backgroundColor: colors.text}]} />
      <View style={[styles.bar, {backgroundColor: colors.text}]} />
      <View style={[styles.bar, {backgroundColor: colors.text}]} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 32,
    height: 32,
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  bar: {
    height: 3,
    width: '100%',
    borderRadius: 2,
  },
});

