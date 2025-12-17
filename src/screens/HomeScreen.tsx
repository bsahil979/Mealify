import React, {useState, useEffect, useRef} from 'react';
import {
  FlatList,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Animated,
  TouchableOpacity,
  Modal,
  ScrollView,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import SearchBar from '../components/SearchBar';
import MealCard from '../components/MealCard';
import HorizontalMealCard from '../components/HorizontalMealCard';
import ThemeToggle from '../components/ThemeToggle';
import CategoryChip from '../components/CategoryChip';
import MenuButton from '../components/MenuButton';
import QuickActionButton from '../components/QuickActionButton';
import TipCard from '../components/TipCard';
import EmptyState from '../components/EmptyState';
import LoadingSkeleton from '../components/LoadingSkeleton';
import {Meal, searchMeals, getCategories, getMealsByCategory, getRandomMeals, Category} from '../api/meals';
import {useTheme} from '../theme/ThemeContext';
import {useFavorites} from '../store/FavoritesContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({navigation}: Props) {
  const {colors, colorScheme} = useTheme();
  const {favorites} = useFavorites();
  const [query, setQuery] = useState('');
  const [meals, setMeals] = useState<Meal[]>([]);
  const [featuredMeals, setFeaturedMeals] = useState<Meal[]>([]);
  const [popularMeals, setPopularMeals] = useState<Meal[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [loadingFeatured, setLoadingFeatured] = useState(true);
  const [loadingPopular, setLoadingPopular] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [menuVisible, setMenuVisible] = useState(false);
  const headerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    loadCategories();
    loadFeaturedMeals();
    loadPopularMeals();
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const loadCategories = async () => {
    try {
      setLoadingCategories(true);
      const cats = await getCategories();
      setCategories(cats);
    } catch (e) {
      // Silent fail for categories
    } finally {
      setLoadingCategories(false);
    }
  };

  const loadFeaturedMeals = async () => {
    try {
      setLoadingFeatured(true);
      const featured = await getRandomMeals(10);
      setFeaturedMeals(featured);
    } catch (e) {
      // Silent fail for featured meals
    } finally {
      setLoadingFeatured(false);
    }
  };

  const loadPopularMeals = async () => {
    try {
      setLoadingPopular(true);
      const popular = await getRandomMeals(6);
      setPopularMeals(popular);
    } catch (e) {
      // Silent fail
    } finally {
      setLoadingPopular(false);
    }
  };

  const handleRandomMeal = async () => {
    try {
      setLoading(true);
      const random = await getRandomMeals(1);
      if (random.length > 0) {
        navigation.navigate('Details', {
          mealId: random[0].idMeal,
          mealName: random[0].strMeal,
        });
      }
    } catch (e) {
      // Silent fail
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryPress = async (category: string) => {
    if (selectedCategory === category) {
      setSelectedCategory(null);
      setMeals([]);
      setTouched(false);
      return;
    }
    setSelectedCategory(category);
    setQuery('');
    setTouched(true);
    try {
      setLoading(true);
      setError(null);
      const results = await getMealsByCategory(category);
      setMeals(results);
    } catch (e) {
      setError('Failed to load meals. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    setTouched(true);
    setSelectedCategory(null);
    if (!query.trim()) {
      setMeals([]);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const results = await searchMeals(query);
      setMeals(results);
    } catch (e) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const headerOpacity = headerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  const headerTranslateY = headerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 0],
  });

  const renderHeader = () => (
    <>
      <Animated.View
        style={[
          styles.heroSection,
          {
            backgroundColor: colors.background,
            opacity: headerOpacity,
            transform: [{translateY: headerTranslateY}],
          },
        ]}>
        <View style={styles.heroTop}>
          <MenuButton onPress={() => setMenuVisible(true)} />
          <View style={styles.heroTitleContainer}>
            <Text style={[styles.appTitle, {color: colors.text}]}>Mealify</Text>
            <Text style={[styles.subtitle, {color: colors.textSecondary}]}>
              Discover amazing recipes
            </Text>
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Favorites');
              }}
              style={styles.favoritesButton}
              activeOpacity={0.7}>
              <Text style={styles.favoritesIcon}>❤️</Text>
            </TouchableOpacity>
            <ThemeToggle />
          </View>
        </View>
      </Animated.View>

      <View style={styles.searchContainer}>
        <SearchBar value={query} onChangeText={setQuery} onSubmit={handleSearch} />
      </View>

      {categories.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: colors.text}]}>Categories</Text>
          <FlatList
            horizontal
            data={categories}
            keyExtractor={item => item.strCategory}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesList}
            renderItem={({item}) => (
              <CategoryChip
                category={item.strCategory}
                isSelected={selectedCategory === item.strCategory}
                onPress={() => handleCategoryPress(item.strCategory)}
              />
            )}
          />
        </View>
      )}

      {!touched && !selectedCategory && featuredMeals.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: colors.text}]}>Featured Meals</Text>
          {loadingFeatured ? (
            <View style={styles.horizontalLoading}>
              {[1, 2, 3].map(i => (
                <View key={i} style={[styles.skeletonCard, {backgroundColor: colors.card}]} />
              ))}
            </View>
          ) : (
            <FlatList
              horizontal
              data={featuredMeals}
              keyExtractor={item => item.idMeal}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.featuredList}
              renderItem={({item}) => (
                <HorizontalMealCard
                  meal={item}
                  onPress={() =>
                    navigation.navigate('Details', {
                      mealId: item.idMeal,
                      mealName: item.strMeal,
                    })
                  }
                />
              )}
            />
          )}
        </View>
      )}
    </>
  );

  const renderMenu = () => (
    <Modal
      visible={menuVisible}
      transparent
      animationType="slide"
      onRequestClose={() => setMenuVisible(false)}>
      <TouchableOpacity
        style={styles.menuOverlay}
        activeOpacity={1}
        onPress={() => setMenuVisible(false)}>
        <View style={[styles.menuContent, {backgroundColor: colors.card}]}>
          <View style={[styles.menuHeader, {borderBottomColor: colors.border}]}>
            <Text style={[styles.menuTitle, {color: colors.text}]}>Menu</Text>
            <TouchableOpacity
              onPress={() => setMenuVisible(false)}
              style={styles.menuCloseButton}>
              <Text style={[styles.menuCloseText, {color: colors.text}]}>✕</Text>
            </TouchableOpacity>
          </View>
          <ScrollView style={styles.menuItems} contentContainerStyle={styles.menuItemsContent}>
            <TouchableOpacity
              style={[styles.menuItem, {borderBottomColor: colors.border}]}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Favorites');
              }}>
              <Text style={styles.menuItemIcon}>❤️</Text>
              <Text style={[styles.menuItemText, {color: colors.text}]}>Favorites</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.menuItem, {borderBottomColor: colors.border}]}
              onPress={() => {
                setMenuVisible(false);
                loadFeaturedMeals();
              }}>
              <Text style={styles.menuItemIcon}>🔄</Text>
              <Text style={[styles.menuItemText, {color: colors.text}]}>Refresh Featured</Text>
            </TouchableOpacity>
            <View style={[styles.menuItem, styles.menuItemDarkMode, {borderBottomColor: colors.border}]}>
              <Text style={styles.menuItemIcon}>🌙</Text>
              <Text style={[styles.menuItemText, {color: colors.text}]}>Dark Mode</Text>
              <View style={styles.menuItemToggle}>
                <ThemeToggle />
              </View>
            </View>
          </ScrollView>
          <View style={[styles.menuFooter, {borderTopColor: colors.border, backgroundColor: colors.card}]}>
            <TouchableOpacity
              style={styles.menuFooterButton}
              onPress={() => {
                setMenuVisible(false);
                navigation.navigate('Settings');
              }}>
              <Text style={styles.menuItemIcon}>⚙️</Text>
              <Text style={[styles.menuItemText, {color: colors.text}]}>Settings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </TouchableOpacity>
    </Modal>
  );

  const renderListContent = () => {
    if (loading) {
      return <LoadingSkeleton />;
    }

    if (error) {
      return (
        <EmptyState
          icon="😕"
          title="Oops!"
          message={error}
        />
      );
    }

    if (touched && meals.length === 0) {
      return (
        <EmptyState
          icon="🔍"
          title="No meals found"
          message={
            selectedCategory
              ? `No meals found in ${selectedCategory}. Try another category!`
              : "We couldn't find any meals matching your search. Try different keywords!"
          }
        />
      );
    }

    if (!touched && meals.length === 0) {
      return (
        <>
          <View style={styles.bottomSection}>
            <View style={styles.quickActions}>
              <QuickActionButton
                icon="🎲"
                label="Random Meal"
                onPress={handleRandomMeal}
              />
              <QuickActionButton
                icon="❤️"
                label={`Favorites (${favorites.length})`}
                onPress={() => navigation.navigate('Favorites')}
              />
              <QuickActionButton
                icon="🔄"
                label="Refresh"
                onPress={() => {
                  loadFeaturedMeals();
                  loadPopularMeals();
                }}
              />
            </View>

            {popularMeals.length > 0 && (
              <View style={styles.section}>
                <Text style={[styles.sectionTitle, {color: colors.text}]}>Popular Meals</Text>
                {loadingPopular ? (
                  <View style={styles.horizontalLoading}>
                    {[1, 2, 3].map(i => (
                      <View key={i} style={[styles.skeletonCard, {backgroundColor: colors.card}]} />
                    ))}
                  </View>
                ) : (
                  <FlatList
                    horizontal
                    data={popularMeals}
                    keyExtractor={item => item.idMeal}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.featuredList}
                    renderItem={({item}) => (
                      <HorizontalMealCard
                        meal={item}
                        onPress={() =>
                          navigation.navigate('Details', {
                            mealId: item.idMeal,
                            mealName: item.strMeal,
                          })
                        }
                      />
                    )}
                  />
                )}
              </View>
            )}

            <View style={styles.section}>
              <Text style={[styles.sectionTitle, {color: colors.text}]}>Tips & Tricks</Text>
              <TipCard
                icon="🔍"
                title="Search Tips"
                tip="Try searching by ingredient, cuisine, or meal name. You can also browse by category for inspiration!"
              />
              <TipCard
                icon="❤️"
                title="Save Your Favorites"
                tip="Tap the heart icon on any meal card to save it to your favorites. Access them anytime from the menu!"
              />
              <TipCard
                icon="🍳"
                title="Explore Categories"
                tip="Browse different categories to discover new cuisines and cooking styles. Each category has unique recipes waiting for you!"
              />
            </View>

            <View style={styles.statsSection}>
              <View style={[styles.statCard, {backgroundColor: colors.card}]}>
                <Text style={[styles.statNumber, {color: colors.text}]}>{favorites.length}</Text>
                <Text style={[styles.statLabel, {color: colors.textSecondary}]}>Saved Favorites</Text>
              </View>
              <View style={[styles.statCard, {backgroundColor: colors.card}]}>
                <Text style={[styles.statNumber, {color: colors.text}]}>{categories.length}</Text>
                <Text style={[styles.statLabel, {color: colors.textSecondary}]}>Categories</Text>
              </View>
              <View style={[styles.statCard, {backgroundColor: colors.card}]}>
                <Text style={[styles.statNumber, {color: colors.text}]}>∞</Text>
                <Text style={[styles.statLabel, {color: colors.textSecondary}]}>Recipes</Text>
              </View>
            </View>
          </View>
        </>
      );
    }

    return null;
  };

  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      {renderMenu()}
      {meals.length > 0 ? (
        <FlatList
          data={meals}
          keyExtractor={item => item.idMeal}
          contentContainerStyle={styles.list}
          ListHeaderComponent={renderHeader}
          renderItem={({item, index}) => (
            <Animated.View
              style={{
                opacity: headerAnim,
                transform: [
                  {
                    translateY: headerAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [20, 0],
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
      ) : (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
          {renderHeader()}
          {renderListContent()}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  heroSection: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  heroTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  appTitle: {
    fontSize: 36,
    fontWeight: '900',
    letterSpacing: -1,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  favoritesButton: {
    padding: 8,
  },
  favoritesIcon: {
    fontSize: 22,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 12,
    paddingHorizontal: 20,
  },
  categoriesList: {
    paddingHorizontal: 20,
  },
  featuredList: {
    paddingHorizontal: 20,
  },
  horizontalLoading: {
    flexDirection: 'row',
    paddingHorizontal: 20,
  },
  skeletonCard: {
    width: 200,
    height: 200,
    borderRadius: 16,
    marginRight: 16,
  },
  list: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 24,
  },
  menuOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-start',
  },
  menuContent: {
    width: '75%',
    maxWidth: 300,
    height: '100%',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: {width: 2, height: 0},
    shadowOpacity: 0.25,
    shadowRadius: 10,
  },
  menuHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  menuTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  menuCloseButton: {
    padding: 4,
  },
  menuCloseText: {
    fontSize: 24,
    fontWeight: '300',
  },
  menuItems: {
    flex: 1,
  },
  menuItemsContent: {
    flexGrow: 1,
  },
  menuFooter: {
    borderTopWidth: 1,
    padding: 16,
  },
  menuFooterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
  },
  menuItemDarkMode: {
    justifyContent: 'space-between',
  },
  menuItemIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuItemText: {
    fontSize: 16,
    fontWeight: '500',
    flex: 1,
  },
  menuItemToggle: {
    marginLeft: 12,
  },
  bottomSection: {
    paddingBottom: 24,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  statsSection: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 8,
    gap: 12,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: '800',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
  },
});


