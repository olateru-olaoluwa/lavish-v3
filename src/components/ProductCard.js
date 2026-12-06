import React from 'react';
import { View, Text, Image, Pressable, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, FONTS } from '../theme';
import { formatNaira } from '../utils';
import { useProducts } from '../context/ProductsContext';

const CARD_W = (Dimensions.get('window').width - 44) / 2;

// One product tile in the shop grid (used on Home + Favorites)
export default function ProductCard({ product, onPress }) {
  const { favorites, toggleFavorite } = useProducts();
  const isFav = favorites.includes(product.id);

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: 0.97 }], opacity: 0.92 }]}
      onPress={onPress}
    >
      <View style={styles.imgWrap}>
        <Image source={product.image} style={styles.img} resizeMode="cover" />
        <Pressable style={styles.heart} onPress={() => toggleFavorite(product.id)} hitSlop={10}>
          <Ionicons
            name={isFav ? 'heart' : 'heart-outline'}
            size={18}
            color={isFav ? COLORS.danger : COLORS.text}
          />
        </Pressable>
        {product.tag ? (
          <View style={styles.tag}>
            <Text style={styles.tagTxt}>{product.tag}</Text>
          </View>
        ) : null}
      </View>
      <Text style={styles.cat}>{product.category.toUpperCase()}</Text>
      <Text style={styles.name} numberOfLines={1}>
        {product.name}
      </Text>
      <Text style={styles.price}>{formatNaira(product.price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_W,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginBottom: 16,
    padding: 10,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  imgWrap: { position: 'relative' },
  img: { width: '100%', height: CARD_W * 1.15, borderRadius: 12 },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: 'rgba(255,255,255,0.92)',
    borderRadius: 14,
    width: 28,
    height: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    position: 'absolute',
    bottom: 8,
    left: 8,
    backgroundColor: COLORS.primarySoft,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  tagTxt: { fontSize: 9, fontFamily: FONTS.semi, color: COLORS.primaryDark },
  cat: {
    fontSize: 9,
    fontFamily: FONTS.semi,
    color: COLORS.muted,
    letterSpacing: 1,
    marginTop: 10,
  },
  name: { fontSize: 13, fontFamily: FONTS.semi, color: COLORS.text, marginTop: 2 },
  price: { fontSize: 13, fontFamily: FONTS.bold, color: COLORS.primaryDark, marginTop: 4 },
});
