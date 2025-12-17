import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  icon: string;
  label: string;
  onPress: () => void;
};

export default function QuickActionButton({icon, label, onPress}: Props) {
  const {colors} = useTheme();

  return (
    <TouchableOpacity
      style={[styles.button, {backgroundColor: colors.card, borderColor: colors.border}]}
      onPress={onPress}
      activeOpacity={0.7}>
      <Text style={styles.icon}>{icon}</Text>
      <Text style={[styles.label, {color: colors.text}]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    marginHorizontal: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  icon: {
    fontSize: 32,
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});

