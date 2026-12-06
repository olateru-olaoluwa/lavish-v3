import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../theme';

// Pill-shaped primary button used across the app
export default function PrimaryButton({ title, onPress, style, disabled }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        disabled && { opacity: 0.45 },
        pressed && { transform: [{ scale: 0.98 }] },
        style,
      ]}
    >
      <Text style={styles.txt}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: {
    backgroundColor: COLORS.primary,
    paddingVertical: 16,
    borderRadius: 32,
    alignItems: 'center',
    shadowColor: COLORS.primary,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  txt: {
    color: COLORS.white,
    fontFamily: FONTS.semi,
    fontSize: 15,
    letterSpacing: 0.3,
  },
});
