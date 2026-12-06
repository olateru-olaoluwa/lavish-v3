import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import { useUser } from '../../context/UserContext';
import PrimaryButton from '../../components/PrimaryButton';
import { COLORS, FONTS } from '../../theme';
import { formatNaira, DELIVERY_FEE } from '../../utils';

const PAYMENT_OPTIONS = [
  { key: 'Pay on delivery', icon: 'cash-outline' },
  { key: 'Bank transfer', icon: 'card-outline' },
];

// ─── CHECKOUT: delivery details + fake payment -> place order ─────────
export default function CheckoutScreen({ navigation }) {
  const { items, total, clearCart } = useCart();
  const { user, placeOrder } = useUser();

  const [form, setForm] = useState({
    name: user ? user.name : '',
    phone: '',
    address: '',
  });
  const [payment, setPayment] = useState('Pay on delivery');
  const [errors, setErrors] = useState({});

  const grandTotal = total + DELIVERY_FEE;
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  const handlePlaceOrder = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Your name is required.';
    if (form.phone.trim().length < 7) errs.phone = 'Enter a valid phone number.';
    if (!form.address.trim()) errs.address = 'Your delivery address is required.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    // Save order -> clear bag -> success screen
    const orderId = placeOrder(items, grandTotal, { ...form, payment });
    clearCart();
    navigation.replace('OrderSuccess', { orderId, buyerName: form.name });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <View style={styles.topBar}>
          <Pressable style={styles.circleBtn} onPress={() => navigation.goBack()} hitSlop={8}>
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
          </Pressable>
          <Text style={styles.title}>Checkout</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Delivery details</Text>

          <Text style={styles.label}>Full name</Text>
          <TextInput
            style={styles.input}
            value={form.name}
            onChangeText={set('name')}
            placeholder="Who is receiving this order?"
            placeholderTextColor={COLORS.muted}
          />
          {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

          <Text style={styles.label}>Phone number</Text>
          <TextInput
            style={styles.input}
            value={form.phone}
            onChangeText={set('phone')}
            placeholder="e.g. 0812 345 6789"
            placeholderTextColor={COLORS.muted}
            keyboardType="phone-pad"
          />
          {errors.phone ? <Text style={styles.error}>{errors.phone}</Text> : null}

          <Text style={styles.label}>Delivery address</Text>
          <TextInput
            style={[styles.input, styles.address]}
            value={form.address}
            onChangeText={set('address')}
            placeholder="House number, street, area, city"
            placeholderTextColor={COLORS.muted}
            multiline
          />
          {errors.address ? <Text style={styles.error}>{errors.address}</Text> : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.section}>Payment method</Text>
          {PAYMENT_OPTIONS.map((opt) => {
            const active = payment === opt.key;
            return (
              <Pressable
                key={opt.key}
                onPress={() => setPayment(opt.key)}
                style={[styles.payOption, active && styles.payOptionActive]}
              >
                <Ionicons name={opt.icon} size={20} color={active ? COLORS.primaryDark : COLORS.muted} />
                <Text style={[styles.payTxt, active && styles.payTxtActive]}>{opt.key}</Text>
                {active ? (
                  <Ionicons name="checkmark-circle" size={18} color={COLORS.primary} />
                ) : null}
              </Pressable>
            );
          })}
          <Text style={styles.payNote}>Demo app — no real payment is processed 💜</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Paying</Text>
            <Text style={styles.totalValue}>{formatNaira(grandTotal)}</Text>
          </View>
          <Text style={styles.totalSub}>
            {items.length} item{items.length > 1 ? 's' : ''} + {formatNaira(DELIVERY_FEE)} delivery
          </Text>
          <PrimaryButton title="Place order" onPress={handlePlaceOrder} style={{ marginTop: 16 }} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 16, paddingBottom: 32 },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    paddingTop: 6,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 20, fontFamily: FONTS.serif, color: COLORS.text },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 18,
    marginTop: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  section: { fontSize: 15, fontFamily: FONTS.semi, color: COLORS.text },
  label: { fontSize: 12, fontFamily: FONTS.semi, color: COLORS.muted, marginTop: 14, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.primaryMist,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.text,
  },
  address: { height: 84, textAlignVertical: 'top' },
  error: { color: COLORS.danger, fontFamily: FONTS.body, fontSize: 11.5, marginTop: 5 },
  payOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 14,
    marginTop: 12,
  },
  payOptionActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryMist },
  payTxt: { flex: 1, fontFamily: FONTS.semi, fontSize: 13.5, color: COLORS.muted },
  payTxtActive: { color: COLORS.text },
  payNote: {
    fontSize: 11,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    textAlign: 'center',
    marginTop: 12,
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { fontFamily: FONTS.semi, fontSize: 16, color: COLORS.text },
  totalValue: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.primaryDark },
  totalSub: { fontFamily: FONTS.body, fontSize: 12, color: COLORS.muted, marginTop: 4 },
});
