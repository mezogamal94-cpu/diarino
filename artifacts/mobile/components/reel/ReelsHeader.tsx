import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  onOpenFilter: () => void;
  onOpenNotifications: () => void;
  onOpenAccountMenu: () => void;
  notifBadgeCount?: number;
};

export function ReelsHeader({ onOpenFilter, onOpenNotifications, onOpenAccountMenu, notifBadgeCount = 0 }: Props) {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <View pointerEvents="box-none" style={[styles.container, { top: topPad }]}>
      <Text style={styles.logo}>ديار توك</Text>
      <View style={styles.spacer} />
      <Pressable style={styles.btn} onPress={onOpenFilter} hitSlop={6}>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
          <Path d="M4 6h16M7 12h10M10 18h4" />
        </Svg>
      </Pressable>
      <Pressable style={styles.btn} onPress={onOpenNotifications} hitSlop={6}>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
          <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <Path d="M13.73 21a2 2 0 01-3.46 0" />
        </Svg>
        {notifBadgeCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notifBadgeCount > 9 ? '9+' : notifBadgeCount}</Text>
          </View>
        )}
      </Pressable>
      <Pressable style={styles.btn} onPress={onOpenAccountMenu} hitSlop={6}>
        <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
          <Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
          <Circle cx={12} cy={7} r={4} />
        </Svg>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute', left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 14, paddingVertical: 10,
  },
  logo: { color: 'white', fontWeight: '900', fontSize: 16 },
  spacer: { flex: 1 },
  btn: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: 'rgba(0,0,0,0.35)', alignItems: 'center', justifyContent: 'center',
    marginLeft: 8, position: 'relative',
  },
  badge: {
    position: 'absolute', top: -2, right: -2,
    backgroundColor: '#ef4444', borderRadius: 999,
    minWidth: 15, height: 15, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 2, borderWidth: 1.5, borderColor: 'rgba(0,0,0,0.5)',
  },
  badgeText: { color: 'white', fontSize: 8, fontWeight: '900' },
});
