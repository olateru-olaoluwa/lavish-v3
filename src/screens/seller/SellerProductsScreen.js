import React from 'react';
import { View, Text, Image, Pressable, FlatList, Alert, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../../context/ProductsContext';
import EmptyState from '../../components/EmptyState';
import { COLORS, FONTS } from '../../theme';
import { formatNaira } from '../../utils';

// ─── SELLER: my published products (with delete) ──────────────────────
export default function SellerProductsScreen() {
  const navigation = useNavigation();
  const { products, deleteProduct } = useProducts();
  const myProducts = products.filter((p) => p.mine);

  const confirmDelete = (product) => {
    Alert.alert('Remove product', `Remove "${product.name}" from your shop?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => deleteProduct(product.id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <Text style={styles.title}>My Products</Text>

      {myProducts.length === 0 ? (
        <EmptyState
          icon="pricetags-outline"
          title="Your shop is empty"
          subtitle="Publish your first product and buyers will see it instantly."
          actionLabel="Add your first product"
          onAction={() => navigation.navigate('Add')}
        />
      ) : (
        <FlatList
          data={myProducts}
          keyExtractor={(i) => i.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Image source={item.image} style={styles.thumb} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
                <Text style={styles.cat}>{item.category}</Text>
                <Text style={styles.price}>{formatNaira(item.price)}</Text>
              </View>
              <Pressable style={styles.trash} onPress={() => confirmDelete(item)} hitSlop={8}>
                <Ionicons name="trash-outline" size={18} color={COLORS.danger} />
              </Pressable>
            </View>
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
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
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
  thumb: { width: 64, height: 64, borderRadius: 12 },
  name: { fontSize: 14, fontFamily: FONTS.semi, color: COLORS.text },
  cat: { fontSize: 11, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 2 },
  price: { fontSize: 13, fontFamily: FONTS.bold, color: COLORS.primaryDark, marginTop: 4 },
  trash: { padding: 8 },
});
