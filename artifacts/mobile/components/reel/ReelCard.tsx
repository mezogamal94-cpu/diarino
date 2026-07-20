import { View, Text, Pressable, StyleSheet, useWindowDimensions } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Property, fmtPrice } from '@/lib/types';
import { ReelBackground } from './ReelBackground';

const TAB_BAR_HEIGHT = 64;

type Props = {
  property: Property;
  index: number;
  isActive: boolean;
  isFollowing: boolean;
  isFavorite: boolean;
  onOpenDetails: () => void;
  onOpenSearch: () => void;
  onOpenSeller: () => void;
  onToggleFollow: () => void;
  onToggleFavorite: () => void;
  onShare: () => void;
};

export function ReelCard({
  property: p, index, isFollowing, isFavorite,
  onOpenDetails, onOpenSearch, onOpenSeller, onToggleFollow, onToggleFavorite, onShare,
}: Props) {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const cardHeight = height - TAB_BAR_HEIGHT;

  return (
    <View style={[styles.card, { height: cardHeight }]}>
      <ReelBackground index={index} type={p.type} />

      {/* Gradient fade at bottom */}
      <View style={styles.bottomFade} />

      {/* Right-side action buttons */}
      <View style={[styles.actions, { bottom: insets.bottom + 20 }]}>
        <ActionBtn
          icon={
            <Svg width={24} height={24} viewBox="0 0 24 24" fill={isFavorite ? '#FBBF24' : 'none'} stroke={isFavorite ? '#FBBF24' : 'white'} strokeWidth={2}>
              <Path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
            </Svg>
          }
          label={isFavorite ? 'محفوظ' : 'حفظ'}
          onPress={onToggleFavorite}
        />
        <ActionBtn
          icon={
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <Circle cx={18} cy={5} r={3} /><Circle cx={6} cy={12} r={3} /><Circle cx={18} cy={19} r={3} />
              <Path d="M8.59 13.51l6.83 3.98M15.41 6.51L8.59 10.49" />
            </Svg>
          }
          label="مشاركة"
          onPress={onShare}
        />
        <ActionBtn
          icon={
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <Circle cx={11} cy={11} r={7} /><Path d="M21 21l-4.3-4.3" />
            </Svg>
          }
          label="بحث"
          onPress={onOpenSearch}
        />
        <ActionBtn
          icon={
            <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <Rect x={3} y={3} width={7} height={7} rx={1} />
              <Rect x={14} y={3} width={7} height={7} rx={1} />
              <Rect x={3} y={14} width={7} height={7} rx={1} />
              <Rect x={14} y={14} width={7} height={7} rx={1} />
            </Svg>
          }
          label="تفاصيل"
          onPress={onOpenDetails}
        />
      </View>

      {/* Bottom info */}
      <View style={[styles.info, { bottom: insets.bottom + 24 }]}>
        {/* Seller row */}
        <Pressable style={styles.sellerRow} onPress={onOpenSeller}>
          <View style={styles.sellerAvatar}>
            <Text style={styles.sellerAvatarText}>{p.seller.name.charAt(0)}</Text>
          </View>
          <Text style={styles.sellerName}>{p.seller.name}</Text>
          {p.seller.verified && (
            <View style={styles.verifiedBadge}>
              <Text style={styles.verifiedText}>✓</Text>
            </View>
          )}
          <Pressable
            style={[styles.followBtn, isFollowing && styles.followBtnActive]}
            onPress={onToggleFollow}
          >
            <Text style={[styles.followBtnText, isFollowing && styles.followBtnTextActive]}>
              {isFollowing ? 'يُتابَع' : '+ تابع'}
            </Text>
          </Pressable>
        </Pressable>

        {/* Price + purpose */}
        <View style={styles.priceRow}>
          <View style={[styles.purposeBadge, { backgroundColor: p.purpose === 'sale' ? '#22A652' : '#F4673F' }]}>
            <Text style={styles.purposeText}>{p.purpose === 'sale' ? 'للبيع' : 'للإيجار'}</Text>
          </View>
          <Text style={styles.price}>{fmtPrice(p.price)} ج.م{p.purpose === 'rent' ? ' / شهر' : ''}</Text>
        </View>

        {/* Title */}
        <Text style={styles.title} numberOfLines={2}>{p.title}</Text>

        {/* Meta */}
        <View style={styles.metaRow}>
          <Text style={styles.metaItem}>📍 {p.province} · {p.location}</Text>
          <Text style={styles.metaDot}>·</Text>
          <Text style={styles.metaItem}>📐 {p.area} م²</Text>
          {!!p.rooms && <>
            <Text style={styles.metaDot}>·</Text>
            <Text style={styles.metaItem}>🛏 {p.rooms}</Text>
          </>}
        </View>
      </View>
    </View>
  );
}

function ActionBtn({ icon, label, onPress }: { icon: React.ReactNode; label: string; onPress: () => void }) {
  return (
    <Pressable style={styles.actionBtn} onPress={onPress}>
      <View style={styles.actionIcon}>{icon}</View>
      <Text style={styles.actionLabel}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { width: '100%', backgroundColor: '#000', overflow: 'hidden' },
  bottomFade: {
    position: 'absolute', bottom: 0, left: 0, right: 0, height: 280,
    backgroundColor: 'transparent',
  },
  actions: {
    position: 'absolute', right: 12, gap: 18, alignItems: 'center',
  },
  actionBtn: { alignItems: 'center', gap: 4 },
  actionIcon: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center',
  },
  actionLabel: { color: 'white', fontSize: 10, fontWeight: '700' },
  info: { position: 'absolute', left: 12, right: 70, gap: 6 },
  sellerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  sellerAvatar: {
    width: 32, height: 32, borderRadius: 16,
    backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: 'white',
  },
  sellerAvatarText: { color: 'white', fontWeight: '900', fontSize: 13 },
  sellerName: { color: 'white', fontWeight: '800', fontSize: 13, flex: 1 },
  verifiedBadge: {
    width: 16, height: 16, borderRadius: 8,
    backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center',
  },
  verifiedText: { color: 'white', fontSize: 9, fontWeight: '900' },
  followBtn: {
    borderWidth: 1.5, borderColor: 'white', borderRadius: 20,
    paddingVertical: 3, paddingHorizontal: 10,
  },
  followBtnActive: { backgroundColor: 'rgba(255,255,255,0.2)' },
  followBtnText: { color: 'white', fontSize: 11, fontWeight: '800' },
  followBtnTextActive: { color: 'rgba(255,255,255,0.7)' },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  purposeBadge: { borderRadius: 999, paddingVertical: 3, paddingHorizontal: 10 },
  purposeText: { color: 'white', fontSize: 11, fontWeight: '900' },
  price: { color: 'white', fontSize: 18, fontWeight: '900' },
  title: { color: 'rgba(255,255,255,0.9)', fontSize: 13, fontWeight: '700', lineHeight: 20 },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 4 },
  metaItem: { color: 'rgba(255,255,255,0.75)', fontSize: 11, fontWeight: '600' },
  metaDot: { color: 'rgba(255,255,255,0.4)', fontSize: 11 },
});
