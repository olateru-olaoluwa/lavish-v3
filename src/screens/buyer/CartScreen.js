import React from 'react';
import { View, Text, Image, Pressable, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';
import QtyStepper from '../../components/QtyStepper';
import PrimaryButton from '../../components/PrimaryButton';
import EmptyState from '../../components/EmptyState';
import { COLORS, FONTS } from '../../theme';
import { formatNaira, DELIVERY_FEE } from '../../utils';

// ─── CART (the "Bag"): items, quantities, summary, checkout ───────────
export default function CartScreen() {
  const navigation = useNavigation();
  const { items, changeQty, removeItem, total } = useCart();
  const grandTotal = total + (items.length > 0 ? DELIVERY_FEE : 0);

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <Text style={styles.title}>My Bag</Text>
        <EmptyState
          icon="bag-handle-outline"
          title="Your bag is empty"
          subtitle="Beautiful things are waiting for you on the home page."
          actionLabel="Start shopping"
          onAction={() => navigation.navigate('Home')}
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>My Bag ({items.length})</Text>

      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Image source={item.image} style={styles.thumb} />
            <View style={styles.itemInfo}>
              <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
              <Text style={styles.itemPrice}>{formatNaira(item.price)}</Text>
              <QtyStepper qty={item.qty} onChange={(d) => changeQty(item.id, d)} />
            </View>
            <Pressable style={styles.trash} onPress={() => removeItem(item.id)} hitSlop={8}>
              <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
            </Pressable>
          </View>
        )}
        ListFooterComponent={
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Subtotal</Text>
              <Text style={styles.summaryValue}>{formatNaira(total)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Delivery</Text>
              <Text style={styles.summaryValue}>{formatNaira(DELIVERY_FEE)}</Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatNaira(grandTotal)}</Text>
            </View>
            <PrimaryButton
              title="Proceed to checkout"
              onPress={() => navigation.navigate('Checkout')}
              style={{ marginTop: 18 }}
            />
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  title: {
    fontSize: 26,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 8,
  },
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  item: {
    flexDirection: 'row',
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  thumb: { width: 76, height: 76, borderRadius: 14 },
  itemInfo: { flex: 1, marginLeft: 12, justifyContent: 'space-between' },
  itemName: { fontSize: 14, fontFamily: FONTS.semi, color: COLORS.text, marginRight: 26 },
  itemPrice: { fontSize: 13, fontFamily: FONTS.bold, color: COLORS.primaryDark, marginVertical: 4 },
  trash: { padding: 6, alignSelf: 'flex-start' },
  summary: {
    backgroundColor: COLORS.surface,
    borderRadius: 18,
    padding: 18,
    marginTop: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  summaryLabel: { fontFamily: FONTS.body, fontSize: 13, color: COLORS.muted },
  summaryValue: { fontFamily: FONTS.semi, fontSize: 13, color: COLORS.text },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 12,
    marginBottom: 0,
  },
  totalLabel: { fontFamily: FONTS.semi, fontSize: 15, color: COLORS.text },
  totalValue: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.primaryDark },
});
