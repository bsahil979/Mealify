import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import {Meal, getMealById} from '../api/meals';
import {useFavorites} from '../store/FavoritesContext';
import {useTheme} from '../theme/ThemeContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export default function DetailsScreen({route, navigation}: Props) {
  const {mealId, mealName} = route.params;
  const {colors, colorScheme} = useTheme();
  const [meal, setMeal] = useState<Meal | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const {isFavorite, toggleFavorite} = useFavorites();

  const fav = isFavorite(mealId);

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: mealName,
      headerTintColor: colors.text,
      headerStyle: {backgroundColor: colors.background},
    });
  }, [navigation, mealName, colors]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getMealById(mealId);
        setMeal(data);
      } catch (e) {
        setError('Failed to load recipe details.');
      } finally {
        setLoading(false);
      }
    })();
  }, [mealId]);

  const renderIngredients = () => {
    if (!meal) {
      return null;
    }
    const items: string[] = [];
    for (let i = 1; i <= 20; i += 1) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        items.push(`${ingredient}${measure ? ` - ${measure}` : ''}`);
      }
    }
    return items.map(item => (
      <Text key={item} style={[styles.ingredientItem, {color: colors.textSecondary}]}>
        • {item}
      </Text>
    ));
  };

  if (loading) {
    return (
      <View style={[styles.screen, styles.center, {backgroundColor: colors.background}]}>
        <ActivityIndicator size="large" color="#ff6b6b" />
      </View>
    );
  }

  if (error || !meal) {
    return (
      <View style={[styles.screen, styles.center, {backgroundColor: colors.background}]}>
        <Text style={styles.errorText}>{error ?? 'Recipe not found.'}</Text>
      </View>
    );
  }

  return (
    <ScrollView style={[styles.screen, {backgroundColor: colors.background}]} contentContainerStyle={{paddingBottom: 32}}>
      <Image source={{uri: meal.strMealThumb}} style={styles.image} />
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.title, {color: colors.text}]}>{meal.strMeal}</Text>
          {meal.strCategory ? (
            <Text style={[styles.category, {color: colors.textSecondary}]}>{meal.strCategory}</Text>
          ) : null}
        </View>
        <TouchableOpacity
          onPress={() => toggleFavorite(mealId)}
          style={[styles.favoriteButton, {backgroundColor: colors.favoriteButton}]}
          activeOpacity={0.8}>
          <Text style={[styles.favoriteIcon, {color: colors.textTertiary}, fav && styles.favoriteIconActive]}>
            {fav ? '♥' : '♡'}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={[styles.sectionTitle, {color: colors.text}]}>Ingredients</Text>
      {renderIngredients()}

      <Text style={[styles.sectionTitle, {color: colors.text}]}>Instructions</Text>
      <Text style={[styles.instructions, {color: colors.textSecondary}]}>{meal.strInstructions}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingHorizontal: 20,
  },
  center: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: 260,
    borderRadius: 20,
    marginTop: 16,
    marginBottom: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 4,
  },
  category: {
    fontSize: 14,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  favoriteIcon: {
    fontSize: 22,
  },
  favoriteIconActive: {
    color: '#ff6b6b',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 16,
    marginBottom: 8,
  },
  ingredientItem: {
    marginBottom: 4,
  },
  instructions: {
    lineHeight: 20,
  },
  errorText: {
    color: '#ff6b6b',
  },
});


