import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../../context/ProductsContext';
import { useUser } from '../../context/UserContext';
import ProductCard from '../../components/ProductCard';
import HeroCarousel from '../../components/HeroCarousel';
import FadeInView from '../../components/FadeInView';
import { COLORS, FONTS } from '../../theme';
import { CATEGORIES } from '../../data/products';

// ─── BUYER HOME: greeting, search, categories, hero carousel, grid ────
export default function HomeScreen() {
  const navigation = useNavigation();
  const { products } = useProducts();
  const { user } = useUser();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filtered = products.filter((p) => {
    const matchesCat = category === 'All' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCat && matchesSearch;
  });

  const firstName = user ? user.name.split(' ')[0] : 'there';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={filtered}
        numColumns={2}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.row}
        contentContainerStyle={{ paddingBottom: 28 }}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onPress={() => navigation.navigate('ProductDetails', { id: item.id })}
          />
        )}
        ListHeaderComponent={
          <FadeInView>
            {/* Greeting */}
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Hello, {firstName} 👋</Text>
                <Text style={styles.sub}>What are you looking for?</Text>
              </View>
              <Ionicons name="flower" size={24} color={COLORS.primary} />
            </View>

            {/* Search bar */}
            <View style={styles.searchWrap}>
              <Ionicons name="search" size={18} color={COLORS.muted} />
              <TextInput
                style={styles.searchInput}
                placeholder="Search beautiful things..."
                placeholderTextColor={COLORS.muted}
                value={search}
                onChangeText={setSearch}
              />
              {search ? (
                <Pressable onPress={() => setSearch('')} hitSlop={8}>
                  <Ionicons name="close" size={18} color={COLORS.muted} />
                </Pressable>
              ) : null}
            </View>

            {/* Category chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chips}
            >
              {CATEGORIES.map((c) => (
                <Pressable
                  key={c}
                  onPress={() => setCategory(c)}
                  style={[styles.chip, category === c && styles.chipActive]}
                >
                  <Text style={[styles.chipTxt, category === c && styles.chipTxtActive]}>
                    {c}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>

            {/* Rotating hero banner */}
            <HeroCarousel />
          </FadeInView>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search" size={30} color={COLORS.muted} />
            <Text style={styles.emptyTxt}>No products match "{search}"</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  row: { justifyContent: 'space-between', paddingHorizontal: 16 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  greeting: { fontSize: 24, fontFamily: FONTS.serif, color: COLORS.text },
  sub: { fontSize: 13, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 3 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  searchInput: { flex: 1, marginLeft: 10, fontFamily: FONTS.body, fontSize: 14, color: COLORS.text },
  chips: { flexDirection: 'row', gap: 8, paddingHorizontal: 16, paddingVertical: 14 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipTxt: { fontSize: 12, fontFamily: FONTS.semi, color: COLORS.muted },
  chipTxtActive: { color: COLORS.white },
  empty: { alignItems: 'center', paddingVertical: 50, paddingHorizontal: 24 },
  emptyTxt: { marginTop: 12, fontFamily: FONTS.body, color: COLORS.muted, fontSize: 13 },
});
