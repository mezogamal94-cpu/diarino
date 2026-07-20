import { View, Text, Pressable, Modal, ScrollView, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NotificationItem } from '@/lib/hooks/useNotifications';

type Category = 'properties' | 'requests' | 'system';
type Filter = 'all' | 'unread';

type Props = {
  visible: boolean;
  onClose: () => void;
  activeCat: Category;
  onSwitchCat: (c: Category) => void;
  filter: Filter;
  onSetFilter: (f: Filter) => void;
  badges: Record<Category, number>;
  items: NotificationItem[];
  onMarkAllRead: () => void;
  onItemPress: (index: number) => void;
};

export function NotificationsDropdown({
  visible, onClose, activeCat, onSwitchCat, filter, onSetFilter,
  badges, items, onMarkAllRead, onItemPress,
}: Props) {
  const insets = useSafeAreaInsets();
  const top = (Platform.OS === 'web' ? 67 : insets.top) + 56;

  const CATS: { id: Category; label: string }[] = [
    { id: 'properties', label: 'إعلانات' },
    { id: 'requests', label: 'طلبات' },
    { id: 'system', label: 'نظام' },
  ];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={[styles.panel, { top }]}>
        {/* Header */}
        <View style={styles.panelHeader}>
          <Text style={styles.panelTitle}>الإشعارات</Text>
          <Pressable onPress={onMarkAllRead} hitSlop={6}>
            <Text style={styles.markAll}>قراءة الكل</Text>
          </Pressable>
        </View>

        {/* Category tabs */}
        <View style={styles.cats}>
          {CATS.map((c) => (
            <Pressable key={c.id} style={[styles.catBtn, activeCat === c.id && styles.catBtnActive]} onPress={() => onSwitchCat(c.id)}>
              <Text style={[styles.catText, activeCat === c.id && styles.catTextActive]}>{c.label}</Text>
              {badges[c.id] > 0 && (
                <View style={styles.catBadge}><Text style={styles.catBadgeText}>{badges[c.id]}</Text></View>
              )}
            </Pressable>
          ))}
        </View>

        {/* Filter */}
        <View style={styles.filterRow}>
          {(['all', 'unread'] as Filter[]).map((f) => (
            <Pressable key={f} style={[styles.filterBtn, filter === f && styles.filterBtnActive]} onPress={() => onSetFilter(f)}>
              <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>{f === 'all' ? 'الكل' : 'غير مقروء'}</Text>
            </Pressable>
          ))}
        </View>

        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {items.length === 0 && (
            <Text style={styles.empty}>لا توجد إشعارات</Text>
          )}
          {items.map((item, i) => (
            <Pressable key={item.id} style={[styles.notifItem, !item.read && styles.notifItemUnread]} onPress={() => onItemPress(i)}>
              <View style={[styles.dot, !item.read && styles.dotActive]} />
              <View style={styles.notifContent}>
                <Text style={styles.notifTitle}>{item.title}</Text>
                <Text style={styles.notifBody} numberOfLines={2}>{item.body}</Text>
                <Text style={styles.notifTime}>{item.time}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1 },
  panel: {
    position: 'absolute', right: 12, left: 12,
    backgroundColor: 'white', borderRadius: 16, maxHeight: 420,
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.15, shadowRadius: 12,
    elevation: 8,
  },
  panelHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  panelTitle: { fontSize: 15, fontWeight: '900', color: '#111827' },
  markAll: { fontSize: 12, fontWeight: '700', color: '#22A652' },
  cats: { flexDirection: 'row', paddingHorizontal: 12, paddingVertical: 8, gap: 6 },
  catBtn: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingVertical: 5, paddingHorizontal: 12, borderRadius: 999, backgroundColor: '#f3f4f6' },
  catBtnActive: { backgroundColor: '#ECFDF5' },
  catText: { fontSize: 12, fontWeight: '700', color: '#6b7280' },
  catTextActive: { color: '#22A652' },
  catBadge: { backgroundColor: '#ef4444', borderRadius: 999, minWidth: 16, height: 16, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 3 },
  catBadgeText: { color: 'white', fontSize: 9, fontWeight: '900' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, gap: 6, marginBottom: 4 },
  filterBtn: { paddingVertical: 4, paddingHorizontal: 12, borderRadius: 999, borderWidth: 1, borderColor: '#e5e7eb' },
  filterBtnActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  filterText: { fontSize: 11, fontWeight: '700', color: '#6b7280' },
  filterTextActive: { color: '#22A652' },
  list: { maxHeight: 270 },
  empty: { textAlign: 'center', color: '#9ca3af', fontSize: 13, fontWeight: '700', paddingVertical: 30 },
  notifItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 11, paddingHorizontal: 14, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  notifItemUnread: { backgroundColor: '#f0fdf4' },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#e5e7eb', marginTop: 5 },
  dotActive: { backgroundColor: '#22A652' },
  notifContent: { flex: 1 },
  notifTitle: { fontSize: 13, fontWeight: '800', color: '#111827', marginBottom: 2 },
  notifBody: { fontSize: 12, color: '#6b7280', lineHeight: 18 },
  notifTime: { fontSize: 10, color: '#9ca3af', fontWeight: '600', marginTop: 4 },
});
