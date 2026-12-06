import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ImageBackground, Pressable, Animated, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';

const SLIDES = [
  {
    image: require('../../assets/images/hero.jpg'),
    kicker: 'NEW SEASON',
    title: 'The Lavender Edit',
    italic: 'is here',
  },
  {
    image: require('../../assets/images/banner2.jpg'),
    kicker: 'JUST LANDED',
    title: 'New Arrivals',
    italic: 'fresh every week',
  },
  {
    image: require('../../assets/images/banner3.jpg'),
    kicker: 'LIMITED TIME',
    title: 'Restocked',
    italic: 'customer favourites',
  },
];

// ─── HERO CAROUSEL ────────────────────────────────────────────────────
// Auto-rotating banner with a soft crossfade and tappable dots.
export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const fade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const timer = setInterval(() => {
      Animated.timing(fade, { toValue: 0, duration: 420, useNativeDriver: true }).start(() => {
        setIndex((i) => (i + 1) % SLIDES.length);
        Animated.timing(fade, { toValue: 1, duration: 420, useNativeDriver: true }).start();
      });
    }, 4200);
    return () => clearInterval(timer);
  }, [fade]);

  const goTo = (i) => {
    setIndex(i);
    fade.setValue(1);
  };

  return (
    <View style={styles.wrap}>
      {SLIDES.map((s, i) => (
        <Animated.View
          key={i}
          style={[StyleSheet.absoluteFill, { opacity: i === index ? fade : 0 }]}
        >
          <ImageBackground source={s.image} style={styles.slide} imageStyle={styles.slideImg}>
            <View style={styles.overlay}>
              <Text style={styles.kicker}>{s.kicker}</Text>
              <Text style={styles.title}>{s.title}</Text>
              <Text style={styles.italic}>{s.italic}</Text>
            </View>
          </ImageBackground>
        </Animated.View>
      ))}
      <View style={styles.dots}>
        {SLIDES.map((_, i) => (
          <Pressable
            key={i}
            onPress={() => goTo(i)}
            hitSlop={8}
            style={[styles.dot, i === index && styles.dotActive]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    height: 176,
    marginHorizontal: 16,
    marginBottom: 18,
    borderRadius: 18,
    overflow: 'hidden',
  },
  slide: { height: '100%', justifyContent: 'flex-end' },
  slideImg: { borderRadius: 18 },
  overlay: {
    backgroundColor: 'rgba(47,38,77,0.38)',
    height: '100%',
    justifyContent: 'flex-end',
    padding: 18,
  },
  kicker: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 10,
    fontFamily: FONTS.semi,
    letterSpacing: 2.5,
  },
  title: { color: COLORS.white, fontSize: 26, fontFamily: FONTS.serif, marginTop: 4 },
  italic: {
    color: '#E9DDFB',
    fontSize: 17,
    fontFamily: FONTS.serifItalic,
    marginTop: 2,
  },
  dots: {
    position: 'absolute',
    bottom: 12,
    right: 14,
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: 'rgba(255,255,255,0.55)',
  },
  dotActive: { width: 18, backgroundColor: COLORS.white },
});
