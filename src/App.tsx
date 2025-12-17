import React from 'react';
import {NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import RootNavigator from './navigation/RootNavigator';
import {ThemeProvider, useTheme} from './theme/ThemeContext';
import {FavoritesProvider} from './store/FavoritesContext';

function AppInner() {
  const {colorScheme} = useTheme();

  return (
    <NavigationContainer theme={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <RootNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <FavoritesProvider>
          <AppInner />
        </FavoritesProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}


