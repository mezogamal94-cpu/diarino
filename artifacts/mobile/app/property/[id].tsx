import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable, ScrollView, StyleSheet, Share, Linking } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { properties } from '@/data/mock-properties';
import { fmtPrice } from '@/lib/types';
import { ReelBackground } from '@/components/reel/ReelBackground';
import { useFavorites } from '@/lib/hooks/useFavorites';

export default function PropertyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { favoriteProperties, toggleFavoriteProperty } = useFavorites();
  const property = properties.find((p) => p.id === id);

  if (!property) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.notFoundText}>العقار غير موجود</Text>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.backLink}>العودة</Text>
        </Pressable>
      </View>
    );
  }

  const isFavorite = favoriteProperties.has(property.id);

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <ReelBackground index={0} type={property.type} />
          <View style={styles.heroOverlay} />
          {/* Back button */}
          <Pressable style={[styles.backBtn, { top: insets.top + 8 }]} onPress={() => router.back()}>
            <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
              <Path d="M15 18l-6-6 6-6" />
            </Svg>
          </Pressable>
          {/* Hero bottom info */}
          <View style={styles.heroBottom}>
            <View style={[styles.purposePill, { backgroundColor: property.purpose === 'sale' ? '#22A652' : '#F4673F' }]}>
              <Text style={styles.purposePillText}>{property.purpose === 'sale' ? 'للبيع' : 'للإيجار'}</Text>
            </View>
            <Text style={styles.heroPrice}>{fmtPrice(property.price)} ج.م{property.purpose === 'rent' ? ' / شهر' : ''}</Text>
            <Text style={styles.heroTitle}>{property.title}</Text>
          </View>
        </View>

        <View style={styles.body}>
          {/* Location */}
          <View style={styles.locationRow}>
            <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#22A652" strokeWidth={2}>
              <Path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
              <Circle cx={12} cy={10} r={3} />
            </Svg>
            <Text style={styles.locationText}>{property.province} · {property.location}</Text>
          </View>

          {/* Specs */}
          <View style={styles.specs}>
            <Spec icon="📐" label={`${property.area} م²`} />
            {!!property.rooms && <Spec icon="🛏" label={`${property.rooms} غرف`} />}
            {!!property.baths && <Spec icon="🛁" label={`${property.baths} حمام`} />}
            <Spec icon="🏠" label={property.type} />
          </View>

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>الوصف</Text>
            <Text style={styles.description}>{property.description}</Text>
          </View>

          {/* Seller */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>البائع</Text>
            <Pressable style={styles.sellerCard} onPress={() => router.push(`/seller/${property.seller.id}`)}>
              <View style={styles.sellerAvatar}>
                <Text style={styles.sellerAvatarText}>{property.seller.name.charAt(0)}</Text>
              </View>
              <View style={styles.sellerInfo}>
                <Text style={styles.sellerName}>{property.seller.name}</Text>
                {property.seller.verified && <Text style={styles.verified}>✓ موثق</Text>}
              </View>
              <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth={2}>
                <Path d="M9 18l6-6-6-6" />
              </Svg>
            </Pressable>
          </View>
        </View>
      </ScrollView>

      {/* Bottom actions */}
      <View style={[styles.bottomActions, { paddingBottom: insets.bottom + 12 }]}>
        <Pressable style={styles.favBtn} onPress={() => toggleFavoriteProperty(property.id)}>
          <Svg width={22} height={22} viewBox="0 0 24 24"
            fill={isFavorite ? '#FBBF24' : 'none'}
            stroke={isFavorite ? '#FBBF24' : '#374151'}
            strokeWidth={2}
          >
            <Path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
          </Svg>
        </Pressable>
        <Pressable style={styles.shareBtn} onPress={() => Share.share({ message: `${property.title} — ${fmtPrice(property.price)} ج.م` })}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}>
            <Circle cx={18} cy={5} r={3} /><Circle cx={6} cy={12} r={3} /><Circle cx={18} cy={19} r={3} />
            <Path d="M8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49" />
          </Svg>
        </Pressable>
        {!!property.seller.whatsapp && (
          <Pressable style={styles.contactBtn} onPress={() => Linking.openURL(`https://wa.me/2${property.seller.whatsapp}`)}>
            <Text style={styles.contactBtnText}>تواصل مع البائع</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

function Spec({ icon, label }: { icon: string; label: string }) {
  return (
    <View style={styles.spec}>
      <Text style={styles.specIcon}>{icon}</Text>
      <Text style={styles.specLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 16, fontWeight: '800', color: '#374151' },
  backLink: { color: '#22A652', fontWeight: '700' },
  hero: { height: 300, position: 'relative', justifyContent: 'flex-end' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.35)' },
  backBtn: { position: 'absolute', left: 14, width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  heroBottom: { padding: 16, gap: 4 },
  purposePill: { alignSelf: 'flex-start', borderRadius: 999, paddingVertical: 3, paddingHorizontal: 12, marginBottom: 4 },
  purposePillText: { color: 'white', fontSize: 11, fontWeight: '900' },
  heroPrice: { color: 'white', fontSize: 24, fontWeight: '900' },
  heroTitle: { color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: '700' },
  body: { padding: 18 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  locationText: { fontSize: 14, fontWeight: '700', color: '#374151' },
  specs: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 20 },
  spec: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#f3f4f6', borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12 },
  specIcon: { fontSize: 16 },
  specLabel: { fontSize: 13, fontWeight: '700', color: '#374151' },
  section: { marginBottom: 20 },
  sectionTitle: { fontSize: 15, fontWeight: '900', color: '#111827', marginBottom: 10 },
  description: { fontSize: 13.5, color: '#4b5563', lineHeight: 22 },
  sellerCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#f9fafb', borderRadius: 14, padding: 14 },
  sellerAvatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center' },
  sellerAvatarText: { color: 'white', fontWeight: '900', fontSize: 18 },
  sellerInfo: { flex: 1 },
  sellerName: { fontSize: 14, fontWeight: '800', color: '#111827' },
  verified: { fontSize: 11, color: '#22A652', fontWeight: '700', marginTop: 2 },
  bottomActions: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 16, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6', backgroundColor: 'white' },
  favBtn: { width: 46, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  shareBtn: { width: 46, height: 46, borderRadius: 12, borderWidth: 1.5, borderColor: '#e5e7eb', alignItems: 'center', justifyContent: 'center' },
  contactBtn: { flex: 1, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  contactBtnText: { color: 'white', fontWeight: '900', fontSize: 14 },
});
