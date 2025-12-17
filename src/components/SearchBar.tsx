import React from 'react';
import {StyleSheet, TextInput, View, Text} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
};

export default function SearchBar({value, onChangeText, onSubmit}: Props) {
  const {colors} = useTheme();
  
  return (
    <View style={[styles.container, {backgroundColor: colors.searchBg}]}>
      <Text style={styles.icon}>🔍</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder="Search meals (e.g. pasta, chicken)..."
        placeholderTextColor={colors.textTertiary}
        returnKeyType="search"
        onSubmitEditing={onSubmit}
        style={[styles.input, {color: colors.text}]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  icon: {
    fontSize: 18,
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
});


