import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../../components/PrimaryButton';
import { COLORS, FONTS } from '../../theme';

// ─── ORDER SUCCESS 🎉 ──────────────────────────────────────────────────
export default function OrderSuccessScreen({ route, navigation }) {
  const { orderId, buyerName } = route.params;
  const firstName = buyerName ? buyerName.split(' ')[0] : 'friend';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>
        <View style={styles.circle}>
          <Ionicons name="checkmark-circle" size={56} color={COLORS.white} />
        </View>
        <Text style={styles.title}>Thank you, {firstName}!</Text>
        <Text style={styles.body}>
          Your order{' '}
          <Text style={styles.orderId}>{orderId}</Text>{' '}
          has been placed successfully. Our rider will call you soon to deliver your beautiful things. 💜
        </Text>
        <PrimaryButton
          title="Continue shopping"
          onPress={() => navigation.navigate('Buyer', { screen: 'Home' })}
          style={styles.btn}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  wrap: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  circle: {
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  title: { fontSize: 26, fontFamily: FONTS.serif, color: COLORS.text, textAlign: 'center' },
  body: {
    fontSize: 14,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
  },
  orderId: { fontFamily: FONTS.semi, color: COLORS.primaryDark },
  btn: { alignSelf: 'stretch', marginTop: 30 },
});
