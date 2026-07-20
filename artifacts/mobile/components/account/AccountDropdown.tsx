import { View, Text, Pressable, Modal, StyleSheet, Switch, Platform } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  visible: boolean;
  onClose: () => void;
  notificationsOn: boolean;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenMyAccount: () => void;
  onContactUs: () => void;
  onToggleNotifications: () => void;
  onLogout: () => void;
};

export function AccountDropdown({
  visible, onClose, notificationsOn, favoritesCount,
  onOpenFavorites, onOpenMyAccount, onContactUs, onToggleNotifications, onLogout,
}: Props) {
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.menu, { top: (Platform.OS === 'web' ? 67 : insets.top) + 56 }]}>
        <MenuItem
          icon={<Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}><Path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><Circle cx={12} cy={7} r={4} /></Svg>}
          label="حسابي"
          onPress={() => { onClose(); onOpenMyAccount(); }}
        />
        <MenuItem
          icon={<Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}><Path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></Svg>}
          label={`المفضلة (${favoritesCount})`}
          onPress={() => { onClose(); onOpenFavorites(); }}
        />
        <View style={styles.divider} />
        <View style={styles.toggleRow}>
          <Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}>
            <Path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <Path d="M13.73 21a2 2 0 01-3.46 0" />
          </Svg>
          <Text style={styles.toggleLabel}>الإشعارات</Text>
          <Switch
            value={notificationsOn}
            onValueChange={onToggleNotifications}
            trackColor={{ false: '#e5e7eb', true: '#22A652' }}
            thumbColor="white"
            style={{ transform: [{ scaleX: 0.75 }, { scaleY: 0.75 }] }}
          />
        </View>
        <View style={styles.divider} />
        <MenuItem
          icon={<Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#374151" strokeWidth={2}><Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /></Svg>}
          label="تواصل معنا"
          onPress={() => { onClose(); onContactUs(); }}
        />
        <MenuItem
          icon={<Svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth={2}><Path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><Path d="M16 17l5-5-5-5M21 12H9" /></Svg>}
          label="تسجيل الخروج"
          labelColor="#ef4444"
          onPress={() => { onClose(); onLogout(); }}
        />
      </View>
    </Modal>
  );
}

function MenuItem({ icon, label, labelColor, onPress }: { icon: React.ReactNode; label: string; labelColor?: string; onPress: () => void }) {
  return (
    <Pressable style={styles.menuItem} onPress={onPress}>
      {icon}
      <Text style={[styles.menuLabel, labelColor ? { color: labelColor } : undefined]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1 },
  menu: {
    position: 'absolute', right: 12,
    backgroundColor: 'white', borderRadius: 14, paddingVertical: 6,
    minWidth: 190,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12,
    elevation: 8,
  },
  menuItem: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 11, paddingHorizontal: 16 },
  menuLabel: { fontSize: 13.5, fontWeight: '700', color: '#111827' },
  divider: { height: 1, backgroundColor: '#f3f4f6', marginVertical: 2 },
  toggleRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6, paddingHorizontal: 16 },
  toggleLabel: { flex: 1, fontSize: 13.5, fontWeight: '700', color: '#111827' },
});
