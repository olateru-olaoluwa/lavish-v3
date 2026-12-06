import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';
import { useProducts } from '../../context/ProductsContext';
import PrimaryButton from '../../components/PrimaryButton';
import { COLORS, FONTS } from '../../theme';
import { formatNaira } from '../../utils';

// ─── SELLER DASHBOARD: shop stats + recent orders + quick actions ─────
export default function SellerDashboardScreen({ navigation }) {
  const { user, orders, switchRole } = useUser();
  const { products } = useProducts();

  const myProducts = products.filter((p) => p.mine);
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const itemsSold = orders.reduce(
    (sum, o) => sum + o.items.reduce((a, i) => a + i.qty, 0),
    0
  );

  const firstName = user ? user.name.split(' ')[0] : 'seller';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={orders.slice(0, 3)}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Hello, {firstName} 👋</Text>
                <Text style={styles.sub}>Welcome to your shop dashboard</Text>
              </View>
              <Ionicons name="storefront" size={26} color={COLORS.primary} />
            </View>

            {/* Stats grid */}
            <View style={styles.statsGrid}>
              <View style={styles.statBox}>
                <Ionicons name="pricetags-outline" size={18} color={COLORS.primary} />
                <Text style={styles.statNum}>{myProducts.length}</Text>
                <Text style={styles.statLabel}>Products listed</Text>
              </View>
              <View style={styles.statBox}>
                <Ionicons name="cube-outline" size={18} color={COLORS.primary} />
                <Text style={styles.statNum}>{orders.length}</Text>
                <Text style={styles.statLabel}>Orders received</Text>
              </View>
              <View style={styles.statBox}>
                <Ionicons name="cash-outline" size={18} color={COLORS.primary} />
                <Text style={styles.statNum}>{formatNaira(revenue)}</Text>
                <Text style={styles.statLabel}>Revenue</Text>
              </View>
              <View style={styles.statBox}>
                <Ionicons name="happy-outline" size={18} color={COLORS.primary} />
                <Text style={styles.statNum}>{itemsSold}</Text>
                <Text style={styles.statLabel}>Items sold</Text>
              </View>
            </View>

            <PrimaryButton
              title="Add a new product"
              onPress={() => navigation.navigate('Add')}
              style={{ marginTop: 18 }}
            />

            <Text style={styles.section}>Recent orders</Text>
            {orders.length === 0 ? (
              <Text style={styles.noOrders}>
                No orders yet. When a buyer checks out, the order appears here.
              </Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.orderId}>{item.id}</Text>
              <Text style={styles.orderMeta}>
                {item.info.name} · {item.date}
              </Text>
            </View>
            <Text style={styles.orderTotal}>{formatNaira(item.total)}</Text>
          </View>
        )}
        ListFooterComponent={
          <Pressable style={styles.switchBtn} onPress={switchRole}>
            <Ionicons name="swap-horizontal" size={18} color={COLORS.primaryDark} />
            <Text style={styles.switchTxt}>Switch to Buyer mode</Text>
            <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
          </Pressable>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  list: { padding: 16, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
  },
  greeting: { fontSize: 24, fontFamily: FONTS.serif, color: COLORS.text },
  sub: { fontSize: 13, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 3 },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 18 },
  statBox: {
    width: '47.5%',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  statNum: { fontSize: 18, fontFamily: FONTS.bold, color: COLORS.primaryDark, marginTop: 8 },
  statLabel: { fontSize: 11, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 2 },
  section: {
    fontSize: 18,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginTop: 26,
    marginBottom: 10,
  },
  noOrders: { fontFamily: FONTS.body, fontSize: 12.5, color: COLORS.muted, lineHeight: 20 },
  orderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
  },
  orderId: { fontFamily: FONTS.semi, fontSize: 13, color: COLORS.text },
  orderMeta: { fontFamily: FONTS.body, fontSize: 11.5, color: COLORS.muted, marginTop: 3 },
  orderTotal: { fontFamily: FONTS.bold, fontSize: 13.5, color: COLORS.primaryDark },
  switchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginTop: 16,
  },
  switchTxt: { flex: 1, fontFamily: FONTS.semi, fontSize: 13.5, color: COLORS.text },
});
