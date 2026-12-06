import React, { useState } from 'react';
import { View, Text, Image, Pressable, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../../context/ProductsContext';
import { useCart } from '../../context/CartContext';
import QtyStepper from '../../components/QtyStepper';
import PrimaryButton from '../../components/PrimaryButton';
import { COLORS, FONTS } from '../../theme';
import { formatNaira } from '../../utils';

// ─── PRODUCT DETAILS: image, info, qty picker, add to bag ─────────────
export default function ProductDetailsScreen({ route, navigation }) {
  const { id } = route.params;
  const { products, favorites, toggleFavorite } = useProducts();
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);
  if (!product) {
    return (
      <SafeAreaView style={styles.safe}>
        <Text style={styles.notFound}>Product not found.</Text>
      </SafeAreaView>
    );
  }

  const isFav = favorites.includes(product.id);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
        {/* Header row: back + favorite */}
        <View style={styles.topBar}>
          <Pressable style={styles.circleBtn} onPress={() => navigation.goBack()} hitSlop={8}>
            <Ionicons name="arrow-back" size={20} color={COLORS.text} />
          </Pressable>
          <Pressable style={styles.circleBtn} onPress={() => toggleFavorite(product.id)} hitSlop={8}>
            <Ionicons
              name={isFav ? 'heart' : 'heart-outline'}
              size={20}
              color={isFav ? COLORS.danger : COLORS.text}
            />
          </Pressable>
        </View>

        <Image source={product.image} style={styles.img} resizeMode="cover" />

        <View style={styles.body}>
          <Text style={styles.cat}>{product.category.toUpperCase()}</Text>
          <Text style={styles.name}>{product.name}</Text>

          <View style={styles.priceRow}>
            <Text style={styles.price}>{formatNaira(product.price)}</Text>
            {product.tag ? (
              <View style={styles.tag}>
                <Text style={styles.tagTxt}>{product.tag}</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.section}>Description</Text>
          <Text style={styles.desc}>{product.description}</Text>

          <View style={styles.qtyRow}>
            <Text style={styles.section}>Quantity</Text>
            <QtyStepper qty={qty} onChange={(d) => setQty((q) => Math.max(1, q + d))} />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <PrimaryButton
          title={added ? 'Added to bag ✓' : `Add to bag · ${formatNaira(product.price * qty)}`}
          onPress={handleAdd}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  notFound: { padding: 24, fontFamily: FONTS.body, color: COLORS.muted },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 6,
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  img: {
    width: '100%',
    height: 320,
    marginTop: 10,
  },
  body: { paddingHorizontal: 20, paddingTop: 18 },
  cat: { fontSize: 10, fontFamily: FONTS.semi, color: COLORS.muted, letterSpacing: 1.5 },
  name: { fontSize: 26, fontFamily: FONTS.serif, color: COLORS.text, marginTop: 6 },
  priceRow: { flexDirection: 'row', alignItems: 'center', marginTop: 10, gap: 10 },
  price: { fontSize: 20, fontFamily: FONTS.bold, color: COLORS.primaryDark },
  tag: {
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagTxt: { fontSize: 10, fontFamily: FONTS.semi, color: COLORS.primaryDark },
  section: { fontSize: 14, fontFamily: FONTS.semi, color: COLORS.text, marginTop: 22 },
  desc: {
    fontSize: 13.5,
    fontFamily: FONTS.body,
    color: COLORS.muted,
    lineHeight: 22,
    marginTop: 8,
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footer: { paddingHorizontal: 20, paddingTop: 10 },
});
