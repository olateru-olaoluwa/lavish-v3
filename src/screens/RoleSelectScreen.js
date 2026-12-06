import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../context/UserContext';
import { COLORS, FONTS } from '../theme';

// ─── ONBOARDING: "Are you a Buyer or a Seller?" ───────────────────────
// Choosing a role swaps the whole app UI. They can switch later
// from their profile / dashboard.

export default function RoleSelectScreen() {
  const { user, chooseRole } = useUser();
  const firstName = user ? user.name.split(' ')[0] : 'there';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <Text style={styles.title}>Welcome, {firstName} 🌸</Text>
        <Text style={styles.question}>How will you use Lavish today?</Text>

        <Pressable
          style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.98 }] }]}
          onPress={() => chooseRole('buyer')}
        >
          <View style={[styles.iconCircle, { backgroundColor: COLORS.primarySoft }]}>
            <Ionicons name="bag-handle" size={30} color={COLORS.primaryDark} />
          </View>
          <Text style={styles.cardTitle}>I'm here to shop</Text>
          <Text style={styles.cardSub}>Browse products, save favorites and place orders.</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.98 }] }]}
          onPress={() => chooseRole('seller')}
        >
          <View style={[styles.iconCircle, { backgroundColor: COLORS.taupeSoft }]}>
            <Ionicons name="storefront" size={30} color={COLORS.taupe} />
          </View>
          <Text style={styles.cardTitle}>I want to sell</Text>
          <Text style={styles.cardSub}>Open your shop, publish products and track orders.</Text>
        </Pressable>

        <Text style={styles.note}>You can switch roles anytime from your profile.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  wrap: { flex: 1, justifyContent: 'center', padding: 24 },
  title: { fontSize: 28, fontFamily: FONTS.serif, color: COLORS.text, textAlign: 'center' },
  question: {
    fontSize: 14,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 30,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 22,
    padding: 24,
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  cardTitle: { fontSize: 19, fontFamily: FONTS.serif, color: COLORS.text },
  cardSub: {
    fontSize: 12.5,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 19,
  },
  note: {
    textAlign: 'center',
    fontSize: 12,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    marginTop: 10,
  },
});
