import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme';

// The little - 1 + quantity picker (product details + cart)
export default function QtyStepper({ qty, onChange }) {
  return (
    <View style={styles.wrap}>
      <Pressable style={styles.btn} onPress={() => onChange(-1)} hitSlop={8}>
        <Ionicons name="remove" size={16} color={COLORS.text} />
      </Pressable>
      <Text style={styles.qty}>{qty}</Text>
      <Pressable style={styles.btn} onPress={() => onChange(1)} hitSlop={8}>
        <Ionicons name="add" size={16} color={COLORS.text} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.primaryMist,
    borderRadius: 24,
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  btn: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qty: {
    width: 34,
    textAlign: 'center',
    fontSize: 15,
    fontFamily: FONTS.semi,
    color: COLORS.text,
  },
});
