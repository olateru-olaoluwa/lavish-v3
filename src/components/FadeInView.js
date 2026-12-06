import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

// Wraps its children in a gentle fade-in + rise animation on mount.
// Usage: <FadeInView delay={100}><View .../></FadeInView>
export default function FadeInView({ children, delay = 0, duration = 500, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(16)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration, delay, useNativeDriver: true }),
      Animated.timing(rise, { toValue: 0, duration, delay, useNativeDriver: true }),
    ]).start();
  }, [opacity, rise, duration, delay]);

  return (
    <Animated.View style={[style, { opacity, transform: [{ translateY: rise }] }]}>
      {children}
    </Animated.View>
  );
}
