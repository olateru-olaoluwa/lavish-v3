import React, { useEffect, useRef } from 'react';
import { View, Text, Animated, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme';

// Brief branded splash with a gently pulsing logo, then straight to Login
export default function SplashScreen() {
  const navigation = useNavigation();
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.09, duration: 850, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 850, useNativeDriver: true }),
      ])
    ).start();

    const t = setTimeout(() => navigation.replace('Login'), 2100);
    return () => clearTimeout(t);
  }, [navigation, pulse]);

  return (
    <SafeAreaView style={styles.wrap}>
      <Animated.View style={{ transform: [{ scale: pulse }] }}>
        <View style={styles.badge}>
          <Ionicons name="flower" size={34} color={COLORS.white} />
        </View>
      </Animated.View>
      <Text style={styles.title}>Lavish</Text>
      <Text style={styles.tagline}>shop beautiful things</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    backgroundColor: COLORS.primaryMist,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  title: { fontSize: 30, fontFamily: FONTS.serif, color: COLORS.text },
  tagline: {
    fontSize: 14,
    fontFamily: FONTS.serifItalic,
    color: COLORS.taupe,
    marginTop: 6,
    letterSpacing: 0.5,
  },
});
