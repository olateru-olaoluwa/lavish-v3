import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useProducts } from '../../context/ProductsContext';
import ProductCard from '../../components/ProductCard';
import EmptyState from '../../components/EmptyState';
import { COLORS, FONTS } from '../../theme';

// ─── FAVORITES: products the buyer has hearted ❤️ ─────────────────────
export default function FavoritesScreen() {
  const navigation = useNavigation();
  const { products, favorites } = useProducts();
  const favProducts = products.filter((p) => favorites.includes(p.id));

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>Favorites</Text>

      {favProducts.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No favorites yet"
          subtitle="Tap the heart on any product and it will wait for you here."
          actionLabel="Explore the shop"
          onAction={() => navigation.navigate('Home')}
        />
      ) : (
        <FlatList
          data={favProducts}
          numColumns={2}
          keyExtractor={(item) => item.id}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <ProductCard
              product={item}
              onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
            />
          )}
        />
      )}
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
    paddingBottom: 14,
  },
  list: { paddingBottom: 28 },
  row: { justifyContent: 'space-between', paddingHorizontal: 16 },
});
