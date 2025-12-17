import React, {useEffect, useRef} from 'react';
import {Animated, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Meal} from '../api/meals';
import {useFavorites} from '../store/FavoritesContext';
import {useTheme} from '../theme/ThemeContext';

type Props = {
  meal: Meal;
  onPress: () => void;
};

export default function MealCard({meal, onPress}: Props) {
  const {colors} = useTheme();
  const {isFavorite, toggleFavorite} = useFavorites();
  const fav = isFavorite(meal.idMeal);

  const animatedValue = useRef(new Animated.Value(0)).current;
  const favoriteScale = useRef(new Animated.Value(1)).current;
  const favoriteRotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: 1,
      tension: 50,
      friction: 7,
      useNativeDriver: true,
    }).start();
  }, [animatedValue]);

  const handleFavoritePress = (e: any) => {
    e.stopPropagation();
    toggleFavorite(meal.idMeal);
    
    Animated.sequence([
      Animated.parallel([
        Animated.spring(favoriteScale, {
          toValue: 1.3,
          tension: 300,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.timing(favoriteRotation, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
      Animated.parallel([
        Animated.spring(favoriteScale, {
          toValue: 1,
          tension: 300,
          friction: 3,
          useNativeDriver: true,
        }),
        Animated.timing(favoriteRotation, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]),
    ]).start();
  };

  const animatedStyle = {
    opacity: animatedValue,
    transform: [
      {
        translateY: animatedValue.interpolate({
          inputRange: [0, 1],
          outputRange: [20, 0],
        }),
      },
    ],
  };

  const favoriteAnimatedStyle = {
    transform: [
      {scale: favoriteScale},
      {
        rotate: favoriteRotation.interpolate({
          inputRange: [0, 1],
          outputRange: ['0deg', '360deg'],
        }),
      },
    ],
  };

  return (
    <Animated.View style={[styles.card, {backgroundColor: colors.card}, animatedStyle]}>
      <TouchableOpacity onPress={onPress} activeOpacity={0.85}>
        <Image source={{uri: meal.strMealThumb}} style={styles.image} />
        <View style={styles.content}>
          <View style={styles.headerRow}>
            <Text style={[styles.title, {color: colors.text}]} numberOfLines={2}>
              {meal.strMeal}
            </Text>
            <TouchableOpacity
              onPress={handleFavoritePress}
              activeOpacity={0.7}
              hitSlop={{top: 10, bottom: 10, left: 10, right: 10}}>
              <Animated.Text
                style={[
                  styles.favorite,
                  {color: colors.textTertiary},
                  fav ? styles.favoriteActive : undefined,
                  favoriteAnimatedStyle,
                ]}>
                {fav ? '♥' : '♡'}
              </Animated.Text>
            </TouchableOpacity>
          </View>
          {meal.strCategory ? (
            <View style={styles.categoryContainer}>
              <Text style={[styles.category, {color: colors.textSecondary}]} numberOfLines={1}>
                {meal.strCategory}
              </Text>
            </View>
          ) : null}
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
  image: {
    width: '100%',
    height: 200,
  },
  content: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    flex: 1,
    fontSize: 17,
    fontWeight: '700',
    marginRight: 12,
    lineHeight: 22,
  },
  categoryContainer: {
    marginTop: 4,
  },
  category: {
    fontSize: 13,
    fontWeight: '500',
  },
  favorite: {
    fontSize: 22,
    paddingHorizontal: 4,
  },
  favoriteActive: {
    color: '#ff6b6b',
  },
});


