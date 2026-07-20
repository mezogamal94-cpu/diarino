import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable, FlatList, StyleSheet, Linking } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { properties } from '@/data/mock-properties';
import { fmtPrice } from '@/lib/types';
import { ReelBackground } from '@/components/reel/ReelBackground';

export default function SellerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const [isFollowing, setIsFollowing] = useState(false);

  const sellerListings = properties.filter((p) => p.seller.id === id);
  const seller = sellerListings[0]?.seller ?? { id, name: 'البائع', verified: false };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth={2.5}>
            <Path d="M15 18l-6-6 6-6" />
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>ملف البائع</Text>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={sellerListings}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={{ gap: 10, paddingHorizontal: 14 }}
        contentContainerStyle={{ paddingBottom: 30 }}
        ListHeaderComponent={() => (
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{seller.name.charAt(0)}</Text>
            </View>
            <Text style={styles.name}>{seller.name}</Text>
            {seller.verified && <Text style={styles.verified}>✓ موثق على ديار توك</Text>}
            <Text style={styles.listingsCount}>{sellerListings.length} إعلانات</Text>
            <View style={styles.actionRow}>
              <Pressable style={[styles.followBtn, isFollowing && styles.followBtnActive]} onPress={() => setIsFollowing((v) => !v)}>
                <Text style={[styles.followBtnText, isFollowing && styles.followBtnTextActive]}>
                  {isFollowing ? '✓ يُتابَع' : '+ تابع'}
                </Text>
              </Pressable>
              {!!seller.whatsapp && (
                <Pressable style={styles.waBtn} onPress={() => Linking.openURL(`https://wa.me/2${seller.whatsapp}`)}>
                  <Text style={styles.waBtnText}>واتساب</Text>
                </Pressable>
              )}
            </View>
            <Text style={styles.sectionLabel}>إعلانات البائع</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.empty}>لا توجد إعلانات بعد</Text>}
        renderItem={({ item, index }) => (
          <Pressable style={styles.card} onPress={() => router.push(`/property/${item.id}`)}>
            <View style={styles.cardMedia}>
              <ReelBackground index={index} type={item.type} />
              <View style={[styles.purposeBadge, { backgroundColor: item.purpose === 'sale' ? '#22A652' : '#F4673F' }]}>
                <Text style={styles.purposeText}>{item.purpose === 'sale' ? 'بيع' : 'إيجار'}</Text>
              </View>
            </View>
            <View style={styles.cardInfo}>
              <Text style={styles.cardType}>{item.type}</Text>
              <Text style={styles.cardPrice}>{fmtPrice(item.price)} ج.م</Text>
              <Text style={styles.cardLoc} numberOfLines={1}>📍 {item.location}</Text>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  headerTitle: { fontSize: 15, fontWeight: '900', color: '#111827' },
  profileSection: { alignItems: 'center', paddingVertical: 24, paddingHorizontal: 14 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  avatarText: { color: 'white', fontWeight: '900', fontSize: 28 },
  name: { fontSize: 18, fontWeight: '900', color: '#111827', marginBottom: 4 },
  verified: { fontSize: 12, color: '#22A652', fontWeight: '700', marginBottom: 4 },
  listingsCount: { fontSize: 12, color: '#9ca3af', marginBottom: 14 },
  actionRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  followBtn: { borderWidth: 1.5, borderColor: '#22A652', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 24 },
  followBtnActive: { backgroundColor: '#22A652' },
  followBtnText: { color: '#22A652', fontWeight: '800', fontSize: 13 },
  followBtnTextActive: { color: 'white' },
  waBtn: { backgroundColor: '#25D366', borderRadius: 20, paddingVertical: 8, paddingHorizontal: 24 },
  waBtnText: { color: 'white', fontWeight: '800', fontSize: 13 },
  sectionLabel: { fontSize: 14, fontWeight: '900', color: '#111827', alignSelf: 'flex-start', marginBottom: 10 },
  empty: { textAlign: 'center', color: '#9ca3af', paddingTop: 30, fontSize: 13 },
  card: { flex: 1, backgroundColor: '#f9fafb', borderRadius: 14, overflow: 'hidden', marginBottom: 10 },
  cardMedia: { height: 110, position: 'relative' },
  purposeBadge: { position: 'absolute', top: 7, right: 7, borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8 },
  purposeText: { color: 'white', fontSize: 9, fontWeight: '900' },
  cardInfo: { padding: 9 },
  cardType: { fontSize: 10, fontWeight: '800', color: '#9ca3af', marginBottom: 2 },
  cardPrice: { fontSize: 12.5, fontWeight: '900', color: '#22A652', marginBottom: 3 },
  cardLoc: { fontSize: 10, color: '#6b7280' },
});
