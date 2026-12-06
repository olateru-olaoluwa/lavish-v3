import React from 'react';
import { View, Text, Pressable, FlatList, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '../../context/UserContext';
import { useProducts } from '../../context/ProductsContext';
import { COLORS, FONTS } from '../../theme';
import { formatNaira } from '../../utils';

// ─── BUYER PROFILE: account, stats, my orders, role switch, logout ────
export default function ProfileScreen() {
  const { user, role, orders, logout, switchRole } = useUser();
  const { favorites } = useProducts();

  const initials = user
    ? user.name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : 'LL';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            {/* Account card */}
            <View style={styles.accountCard}>
              <View style={styles.avatar}>
                <Text style={styles.avatarTxt}>{initials}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{user ? user.name : 'Guest'}</Text>
                <Text style={styles.email}>{user ? user.email : ''}</Text>
                <View style={styles.roleChip}>
                  <Text style={styles.roleChipTxt}>
                    {role === 'buyer' ? 'Buyer mode' : 'Seller mode'}
                  </Text>
                </View>
              </View>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{orders.length}</Text>
                <Text style={styles.statLabel}>Orders</Text>
              </View>
              <View style={styles.statBox}>
                <Text style={styles.statNum}>{favorites.length}</Text>
                <Text style={styles.statLabel}>Favorites</Text>
              </View>
            </View>

            {/* Orders heading */}
            <Text style={styles.section}>My Orders</Text>
            {orders.length === 0 ? (
              <Text style={styles.noOrders}>
                No orders yet — your order history will appear here after checkout.
              </Text>
            ) : null}
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.orderId}>{item.id}</Text>
              <Text style={styles.orderMeta}>
                {item.date} · {item.items.length} item{item.items.length > 1 ? 's' : ''}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={styles.orderTotal}>{formatNaira(item.total)}</Text>
              <View style={styles.statusChip}>
                <Text style={styles.statusTxt}>{item.status}</Text>
              </View>
            </View>
          </View>
        )}
        ListFooterComponent={
          <View>
            {/* Actions */}
            <Pressable style={styles.actionBtn} onPress={switchRole}>
              <Ionicons name="swap-horizontal" size={18} color={COLORS.primaryDark} />
              <Text style={styles.actionTxt}>Switch to Seller mode</Text>
              <Ionicons name="chevron-forward" size={16} color={COLORS.muted} />
            </Pressable>
            <Pressable style={[styles.actionBtn, styles.logoutBtn]} onPress={logout}>
              <Ionicons name="log-out-outline" size={18} color={COLORS.danger} />
              <Text style={[styles.actionTxt, { color: COLORS.danger }]}>Log out</Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  list: { padding: 16, paddingBottom: 32 },
  accountCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: COLORS.surface,
    borderRadius: 20,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarTxt: { color: COLORS.white, fontSize: 20, fontFamily: FONTS.bold },
  name: { fontSize: 17, fontFamily: FONTS.serif, color: COLORS.text },
  email: { fontSize: 12, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 2 },
  roleChip: {
    alignSelf: 'flex-start',
    backgroundColor: COLORS.primarySoft,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginTop: 7,
  },
  roleChipTxt: { fontSize: 10, fontFamily: FONTS.semi, color: COLORS.primaryDark },
  statsRow: { flexDirection: 'row', gap: 12, marginTop: 14 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    alignItems: 'center',
    paddingVertical: 14,
  },
  statNum: { fontSize: 20, fontFamily: FONTS.bold, color: COLORS.primaryDark },
  statLabel: { fontSize: 11, fontFamily: FONTS.body, color: COLORS.muted, marginTop: 2 },
  section: {
    fontSize: 18,
    fontFamily: FONTS.serif,
    color: COLORS.text,
    marginTop: 24,
    marginBottom: 10,
  },
  noOrders: {
    fontFamily: FONTS.body,
    fontSize: 12.5,
    color: COLORS.muted,
    lineHeight: 20,
  },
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
  statusChip: {
    backgroundColor: COLORS.primarySoft,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 3,
    marginTop: 5,
  },
  statusTxt: { fontSize: 9.5, fontFamily: FONTS.semi, color: COLORS.primaryDark },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 16,
    marginTop: 12,
  },
  logoutBtn: { borderWidth: 1, borderColor: '#F0DCDA' },
  actionTxt: { flex: 1, fontFamily: FONTS.semi, fontSize: 13.5, color: COLORS.text },
});
