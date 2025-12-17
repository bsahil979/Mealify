import React from 'react';
import {StyleSheet, Text, TouchableOpacity, Animated} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  category: string;
  isSelected: boolean;
  onPress: () => void;
};

export default function CategoryChip({category, isSelected, onPress}: Props) {
  const {colors} = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
    onPress();
  };

  return (
    <Animated.View style={{transform: [{scale: scaleAnim}]}}>
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.8}
        style={[
          styles.chip,
          {
            backgroundColor: isSelected ? '#ff6b6b' : colors.searchBg,
            borderColor: isSelected ? '#ff6b6b' : colors.border,
          },
        ]}>
        <Text
          style={[
            styles.chipText,
            {
              color: isSelected ? '#ffffff' : colors.text,
              fontWeight: isSelected ? '600' : '500',
            },
          ]}>
          {category}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
  },
  chipText: {
    fontSize: 14,
  },
});

