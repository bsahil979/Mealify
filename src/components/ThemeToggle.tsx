import React from 'react';
import {StyleSheet, Switch, View} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

export default function ThemeToggle() {
  const {colorScheme, colors, toggleTheme} = useTheme();
  const isDark = colorScheme === 'dark';

  return (
    <View style={[styles.container, {backgroundColor: colors.searchBg}]}>
      <Switch
        value={isDark}
        onValueChange={toggleTheme}
        trackColor={{false: colors.border, true: '#ff6b6b'}}
        thumbColor={colors.background}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
});


