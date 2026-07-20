import { View, Text, Pressable, StyleSheet, Platform } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  title: string;
  notifBadgeCount?: number;
  onOpenNotifications: () => void;
  onOpenAccountMenu: () => void;
};

export function PageTopBar({ title, notifBadgeCount = 0, onOpenNotifications, onOpenAccountMenu }: Props) {
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === 'web' ? 67 : insets.top;

  return (
    <View style={[styles.bar, { paddingTop: topPad + 8 }]}>
      <Text style={styles.logo}>ديار توك</Text>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.actions}>
        <Pressable style={styles.iconBtn} onPress={onOpenNotifications} hitSlop={6}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}>
            <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <Path d="M13.73 21a2 2 0 01-3.46 0" />
          </Svg>
          {notifBadgeCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notifBadgeCount > 9 ? '9+' : notifBadgeCount}</Text>
            </View>
          )}
        </Pressable>
        <Pressable style={styles.iconBtn} onPress={onOpenAccountMenu} hitSlop={6}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}>
            <Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
            <Circle cx={12} cy={7} r={4} />
          </Svg>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 10,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  logo: { fontSize: 15, fontWeight: '900', color: '#22A652' },
  title: { flex: 1, textAlign: 'center', fontSize: 15, fontWeight: '800', color: '#111827' },
  actions: { flexDirection: 'row', gap: 6 },
  iconBtn: { padding: 4, position: 'relative' },
  badge: {
    position: 'absolute', top: 0, right: 0,
    backgroundColor: '#ef4444', borderRadius: 999,
    minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center',
    paddingHorizontal: 3, borderWidth: 1.5, borderColor: 'white',
  },
  badgeText: { color: 'white', fontSize: 8.5, fontWeight: '900' },
});
