import React, {useEffect, useRef} from 'react';
import {Animated, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Meal} from '../api/meals';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  meal: Meal;
  onPress: () => void;
};

export default function HorizontalMealCard({meal, onPress}: Props) {
  const {colors} = useTheme();
  const animatedValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [animatedValue]);

  const animatedStyle = {
    opacity: animatedValue,
    transform: [
      {
        scale: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [0.9, 1],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.card, {backgroundColor: colors.card}, animatedStyle]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.touchable}>
        <Image source={{uri: meal.strMealThumb}} style={styles.image} />
        <View style={styles.content}>
          <Text style={[styles.title, {color: colors.text}]} numberOfLines={2}>
            {meal.strMeal}
          </Text>
          {meal.strCategory && (
            <Text style={[styles.category, {color: colors.textSecondary}]} numberOfLines={1}>
              {meal.strCategory}
            </Text>
          )}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 200,
    borderRadius: 16,
    overflow: 'hidden',
    marginRight: 16,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  touchable: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: 140,
  },
  content: {
    padding: 12,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 4,
    lineHeight: 20,
  },
  category: {
    fontSize: 12,
    fontWeight: '500',
  },
});

