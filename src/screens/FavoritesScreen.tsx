import React, {useEffect, useState, useRef} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Animated,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import MealCard from '../components/MealCard';
import EmptyState from '../components/EmptyState';
import {useFavorites} from '../store/FavoritesContext';
import {useTheme} from '../theme/ThemeContext';
import {Meal, getMealById} from '../api/meals';

type Props = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

export default function FavoritesScreen({navigation}: Props) {
  const {colors, colorScheme} = useTheme();
  const {favorites} = useFavorites();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: 'Favorites',
      headerTintColor: colors.text,
      headerStyle: {backgroundColor: colors.background},
    });
  }, [navigation, colors]);

  useEffect(() => {
    loadFavorites();
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, [favorites]);

  const loadFavorites = async () => {
    if (favorites.length === 0) {
      setMeals([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      const mealPromises = favorites.map(id => getMealById(id));
      const results = await Promise.all(mealPromises);
      setMeals(results.filter((meal): meal is Meal => meal !== null));
    } catch (e) {
      // Silent fail
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}]}>
        <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
        <View style={styles.container}>
          <EmptyState
            icon="⏳"
            title="Loading favorites..."
            message="Please wait while we fetch your favorite meals."
          />
        </View>
      </SafeAreaView>
    );
  }

  if (meals.length === 0) {
    return (
      <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}]}>
        <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
        <View style={styles.container}>
          <EmptyState
            icon="❤️"
            title="No favorites yet"
            message="Start exploring meals and tap the heart icon to save your favorites!"
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      <Animated.View
        style={[
          styles.container,
          {
            opacity: fadeAnim,
            transform: [
              {
                translateY: fadeAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [20, 0],
                }),
              },
            ],
          },
        ]}>
        <Text style={[styles.header, {color: colors.text}]}>
          {meals.length} {meals.length === 1 ? 'Favorite' : 'Favorites'}
        </Text>
        <FlatList
          data={meals}
          keyExtractor={item => item.idMeal}
          contentContainerStyle={styles.list}
          renderItem={({item, index}) => (
            <Animated.View
              style={{
                opacity: fadeAnim,
                transform: [
                  {
                    translateY: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [30, 0],
                    }),
                  },
                ],
              }}>
              <MealCard
                meal={item}
                onPress={() =>
                  navigation.navigate('Details', {
                    mealId: item.idMeal,
                    mealName: item.strMeal,
                  })
                }
              />
            </Animated.View>
          )}
          showsVerticalScrollIndicator={false}
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  list: {
    paddingBottom: 24,
  },
});

