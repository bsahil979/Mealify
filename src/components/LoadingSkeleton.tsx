import React, {useEffect, useRef} from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import {useTheme} from '../theme/ThemeContext';

export default function LoadingSkeleton() {
  const {colors} = useTheme();
  const shimmerAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(shimmerAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(shimmerAnim, {
          toValue: 0,
          duration: 1000,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [shimmerAnim]);

  const opacity = shimmerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.3, 0.7],
  });

  return (
    <View style={styles.container}>
      {[1, 2, 3].map(i => (
        <Animated.View
          key={i}
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              opacity,
            },
          ]}>
          <View style={[styles.imagePlaceholder, {backgroundColor: colors.surface}]} />
          <View style={styles.content}>
            <View style={[styles.titlePlaceholder, {backgroundColor: colors.surface}]} />
            <View style={[styles.categoryPlaceholder, {backgroundColor: colors.surface}]} />
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 8,
  },
  card: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 2,
  },
  imagePlaceholder: {
    width: '100%',
    height: 180,
  },
  content: {
    padding: 12,
  },
  titlePlaceholder: {
    height: 20,
    width: '70%',
    borderRadius: 4,
    marginBottom: 8,
  },
  categoryPlaceholder: {
    height: 14,
    width: '40%',
    borderRadius: 4,
  },
});

