import React from 'react';
import {
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';
import {NativeStackScreenProps} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/RootNavigator';
import ThemeToggle from '../components/ThemeToggle';
import {useTheme} from '../theme/ThemeContext';
import {useFavorites} from '../store/FavoritesContext';

type Props = NativeStackScreenProps<RootStackParamList, 'Settings'>;

export default function SettingsScreen({navigation}: Props) {
  const {colors, colorScheme} = useTheme();
  const {favorites} = useFavorites();

  React.useEffect(() => {
    navigation.setOptions({
      headerShown: true,
      headerTitle: 'Settings',
      headerTintColor: colors.text,
      headerStyle: {backgroundColor: colors.background},
    });
  }, [navigation, colors]);

  const SettingItem = ({
    icon,
    title,
    description,
    onPress,
    rightComponent,
  }: {
    icon: string;
    title: string;
    description?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity
      style={[styles.settingItem, {borderBottomColor: colors.border}]}
      onPress={onPress}
      disabled={!onPress}
      activeOpacity={onPress ? 0.7 : 1}>
      <Text style={styles.settingIcon}>{icon}</Text>
      <View style={styles.settingContent}>
        <Text style={[styles.settingTitle, {color: colors.text}]}>{title}</Text>
        {description && (
          <Text style={[styles.settingDescription, {color: colors.textSecondary}]}>
            {description}
          </Text>
        )}
      </View>
      {rightComponent && <View style={styles.settingRight}>{rightComponent}</View>}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[styles.safe, {backgroundColor: colors.background}]}>
      <StatusBar barStyle={colorScheme === 'dark' ? 'light-content' : 'dark-content'} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: colors.text}]}>Appearance</Text>
          <View style={[styles.settingCard, {backgroundColor: colors.card}]}>
            <SettingItem
              icon="🌙"
              title="Dark Mode"
              description="Toggle between light and dark theme"
              rightComponent={<ThemeToggle />}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: colors.text}]}>Data</Text>
          <View style={[styles.settingCard, {backgroundColor: colors.card}]}>
            <SettingItem
              icon="❤️"
              title="Favorites"
              description={`${favorites.length} saved meals`}
              onPress={() => navigation.navigate('Favorites')}
            />
            <SettingItem
              icon="📊"
              title="Statistics"
              description={`${favorites.length} favorites • ${favorites.length > 0 ? 'Active' : 'No favorites yet'}`}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, {color: colors.text}]}>About</Text>
          <View style={[styles.settingCard, {backgroundColor: colors.card}]}>
            <SettingItem
              icon="🍽️"
              title="Mealify"
              description="Discover amazing recipes from around the world"
            />
            <SettingItem
              icon="📱"
              title="Version"
              description="1.0.0"
            />
            <SettingItem
              icon="🌐"
              title="Data Source"
              description="TheMealDB API"
            />
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={[styles.footerText, {color: colors.textTertiary}]}>
            Made with ❤️ for food lovers
          </Text>
        </View>
      </ScrollView>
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
  section: {
    marginBottom: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  settingCard: {
    borderRadius: 16,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
  },
  settingIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  settingDescription: {
    fontSize: 13,
    marginTop: 2,
  },
  settingRight: {
    marginLeft: 12,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 13,
    textAlign: 'center',
  },
});

