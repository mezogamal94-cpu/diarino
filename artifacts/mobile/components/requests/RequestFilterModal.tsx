import { View, Text, Pressable, Modal, StyleSheet } from 'react-native';

export type RequestFilters = {
  province: string;
  location: string;
  type: string;
  purpose: 'all' | 'sale' | 'rent';
};

export const DEFAULT_REQUEST_FILTERS: RequestFilters = {
  province: '',
  location: '',
  type: 'all',
  purpose: 'all',
};

const PROVINCES = ['', 'القاهرة', 'الجيزة', 'الإسكندرية', 'الساحل الشمالي'];
const TYPES = ['all', 'شقة', 'فيلا', 'دوبلكس', 'أرض', 'محل تجاري', 'مكتب', 'شاليه'];

type Props = { visible: boolean; value: RequestFilters; onApply: (f: RequestFilters) => void; onClose: () => void };

export function RequestFilterModal({ visible, value, onApply, onClose }: Props) {
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.heading}>تصفية الطلبات</Text>

        <Text style={styles.label}>الغرض</Text>
        <View style={styles.chips}>
          {(['all', 'sale', 'rent'] as const).map((p) => (
            <Chip key={p} label={p === 'all' ? 'الكل' : p === 'sale' ? 'بيع' : 'إيجار'}
              active={value.purpose === p} onPress={() => onApply({ ...value, purpose: p })} />
          ))}
        </View>

        <Text style={styles.label}>النوع</Text>
        <View style={styles.chips}>
          {TYPES.map((t) => (
            <Chip key={t} label={t === 'all' ? 'الكل' : t}
              active={value.type === t} onPress={() => onApply({ ...value, type: t })} />
          ))}
        </View>

        <Text style={styles.label}>المحافظة</Text>
        <View style={styles.chips}>
          {PROVINCES.map((p) => (
            <Chip key={p} label={p === '' ? 'الكل' : p}
              active={value.province === p} onPress={() => onApply({ ...value, province: p, location: '' })} />
          ))}
        </View>

        <View style={styles.footer}>
          <Pressable style={styles.resetBtn} onPress={() => onApply(DEFAULT_REQUEST_FILTERS)}>
            <Text style={styles.resetText}>إعادة ضبط</Text>
          </Pressable>
          <Pressable style={styles.applyBtn} onPress={onClose}>
            <Text style={styles.applyText}>تطبيق</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 12, fontWeight: '800', color: '#6b7280', marginBottom: 8, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7, marginBottom: 10 },
  chip: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 },
  chipActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  chipText: { fontSize: 12, color: '#374151', fontWeight: '700' },
  chipTextActive: { color: '#22A652' },
  footer: { flexDirection: 'row', gap: 10, marginTop: 12 },
  resetBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  resetText: { color: '#374151', fontWeight: '800' },
  applyBtn: { flex: 2, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  applyText: { color: 'white', fontWeight: '900' },
});
