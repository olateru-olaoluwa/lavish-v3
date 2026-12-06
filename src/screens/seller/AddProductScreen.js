import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  Image,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useProducts } from '../../context/ProductsContext';
import PrimaryButton from '../../components/PrimaryButton';
import { COLORS, FONTS } from '../../theme';
import { CATEGORIES } from '../../data/products';
import { PRODUCT_IMAGES } from '../../data/productImages';

// ─── SELLER: publish a new product to the shop ────────────────────────
export default function AddProductScreen({ navigation }) {
  const { addProduct } = useProducts();

  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Shoes');
  const [imageKey, setImageKey] = useState('p1');
  const [errors, setErrors] = useState({});
  const [published, setPublished] = useState(false);

  const categories = CATEGORIES.filter((c) => c !== 'All');

  const handlePublish = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Give your product a name.';
    if (!price || Number(price) <= 0) errs.price = 'Enter a valid price in Naira.';
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    const chosen = PRODUCT_IMAGES.find((i) => i.key === imageKey);
    addProduct({
      name: name.trim(),
      price: Number(price),
      category,
      description: description.trim() || 'A lovely new arrival at Lavish.',
      image: chosen.source,
    });

    setPublished(true);
    setName('');
    setPrice('');
    setDescription('');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Add Product</Text>
        <Text style={styles.sub}>Publish something beautiful to your shop.</Text>

        {published ? (
          <View style={styles.successBanner}>
            <Ionicons name="checkmark-circle" size={18} color={COLORS.success} />
            <Text style={styles.successTxt}>
              Published! Switch to Buyer mode to see it in the shop.
            </Text>
            <Pressable onPress={() => navigation.navigate('Products')} hitSlop={6}>
              <Text style={styles.successLink}>View</Text>
            </Pressable>
          </View>
        ) : null}

        <View style={styles.card}>
          <Text style={styles.label}>Product name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Vintage Denim Jacket"
            placeholderTextColor={COLORS.muted}
          />
          {errors.name ? <Text style={styles.error}>{errors.name}</Text> : null}

          <Text style={styles.label}>Price (₦)</Text>
          <TextInput
            style={styles.input}
            value={price}
            onChangeText={setPrice}
            placeholder="e.g. 15000"
            placeholderTextColor={COLORS.muted}
            keyboardType="numeric"
          />
          {errors.price ? <Text style={styles.error}>{errors.price}</Text> : null}

          <Text style={styles.label}>Category</Text>
          <View style={styles.chipsWrap}>
            {categories.map((c) => (
              <Pressable
                key={c}
                onPress={() => setCategory(c)}
                style={[styles.chip, category === c && styles.chipActive]}
              >
                <Text style={[styles.chipTxt, category === c && styles.chipTxtActive]}>{c}</Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.label}>Description (optional)</Text>
          <TextInput
            style={[styles.input, styles.address]}
            value={description}
            onChangeText={setDescription}
            placeholder="Tell buyers what makes it special..."
            placeholderTextColor={COLORS.muted}
            multiline
          />
        </View>

        <View style={styles.card}>
          <Text style={styles.label}>Product photo</Text>
          <Text style={styles.hint}>Pick one of our studio photos (demo gallery).</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
            {PRODUCT_IMAGES.map((img) => (
              <Pressable
                key={img.key}
                onPress={() => setImageKey(img.key)}
                style={[styles.thumb, imageKey === img.key && styles.thumbActive]}
              >
                <Image source={img.source} style={styles.thumbImg} />
              </Pressable>
            ))}
          </ScrollView>
        </View>

        <PrimaryButton title="Publish product" onPress={handlePublish} style={{ marginTop: 6 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: { padding: 16, paddingBottom: 32 },
  title: { fontSize: 26, fontFamily: FONTS.serif, color: COLORS.text, marginTop: 8 },
  sub: { fontSize: 13, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 4 },
  successBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#EFF6EF',
    borderWidth: 1,
    borderColor: '#CFE5CF',
    borderRadius: 14,
    padding: 12,
    marginTop: 14,
  },
  successTxt: { flex: 1, fontFamily: FONTS.semi, fontSize: 12, color: COLORS.success },
  successLink: { fontFamily: FONTS.bold, fontSize: 12, color: COLORS.primaryDark },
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
  label: { fontSize: 12, fontFamily: FONTS.semi, color: COLORS.text, marginTop: 10 },
  hint: { fontSize: 11, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 3 },
  input: {
    backgroundColor: COLORS.primaryMist,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: FONTS.body,
    fontSize: 14,
    color: COLORS.text,
    marginTop: 6,
  },
  address: { height: 84, textAlignVertical: 'top' },
  error: { color: COLORS.danger, fontFamily: FONTS.body, fontSize: 11.5, marginTop: 5 },
  chipsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: COLORS.primaryMist,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  chipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  chipTxt: { fontSize: 12, fontFamily: FONTS.semi, color: COLORS.muted },
  chipTxtActive: { color: COLORS.white },
  thumb: {
    width: 64,
    height: 64,
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  thumbActive: { borderColor: COLORS.primary },
  thumbImg: { width: '100%', height: '100%', borderRadius: 10 },
});
