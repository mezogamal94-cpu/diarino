import { View, Text, Pressable, Modal, StyleSheet } from 'react-native';
import { Property } from '@/lib/types';
import { useMyContent } from '@/lib/hooks/useMyContent';

type Props = { visible: boolean; ad: Property | null; onClose: () => void };

export function AdActionSheet({ visible, ad, onClose }: Props) {
  const { removeMyAd, togglePinAd } = useMyContent();

  if (!ad) return null;

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.title} numberOfLines={1}>{ad.title}</Text>
        <ActionItem emoji="📌" label={ad.pinned ? 'إلغاء التثبيت' : 'تثبيت الإعلان'} onPress={() => { togglePinAd(ad.id); onClose(); }} />
        <ActionItem emoji="✏️" label="تعديل الإعلان" onPress={onClose} />
        <ActionItem emoji="📤" label="مشاركة الإعلان" onPress={onClose} />
        <View style={styles.divider} />
        <ActionItem emoji="🗑️" label="حذف الإعلان" color="#ef4444" onPress={() => { removeMyAd(ad.id); onClose(); }} />
        <Pressable style={styles.cancelBtn} onPress={onClose}>
          <Text style={styles.cancelText}>إلغاء</Text>
        </Pressable>
      </View>
    </Modal>
  );
}

function ActionItem({ emoji, label, color, onPress }: { emoji: string; label: string; color?: string; onPress: () => void }) {
  return (
    <Pressable style={styles.item} onPress={onPress}>
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.label, color ? { color } : undefined]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, paddingBottom: 36 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 14 },
  title: { fontSize: 14, fontWeight: '900', color: '#111827', marginBottom: 16, textAlign: 'center' },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: '#f9fafb' },
  emoji: { fontSize: 18 },
  label: { fontSize: 14, fontWeight: '700', color: '#111827' },
  divider: { height: 8 },
  cancelBtn: { marginTop: 12, backgroundColor: '#f3f4f6', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  cancelText: { fontSize: 14, fontWeight: '800', color: '#374151' },
});
