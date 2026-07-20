import { View, Text, Pressable, Modal, ScrollView, StyleSheet } from 'react-native';

export type ReelFilter = { provinces: string[]; regions: string[] };

const PROVINCES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الساحل الشمالي'];
const REGIONS: Record<string, string[]> = {
  'القاهرة': ['مدينة نصر', 'الزمالك', 'المعادي', 'التجمع الخامس', 'عين شمس', 'الشروق', 'وسط البلد'],
  'الجيزة': ['المهندسين', 'الدقي', 'الشيخ زايد', 'أكتوبر', 'الهرم'],
  'الإسكندرية': ['المنتزه', 'الشاطبي', 'سيدي بشر', 'محرم بك'],
  'الساحل الشمالي': ['مارينا', 'العلمين', 'رأس الحكمة'],
};

type Props = {
  visible: boolean;
  value: ReelFilter;
  onApply: (f: ReelFilter) => void;
  onClose: () => void;
};

export function ReelFilterModal({ visible, value, onApply, onClose }: Props) {
  function toggle<T>(arr: T[], item: T): T[] {
    return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.heading}>فلترة الريلز</Text>
        <ScrollView>
          <Text style={styles.label}>المحافظة</Text>
          <View style={styles.chips}>
            {PROVINCES.map((p) => (
              <Chip
                key={p}
                label={p}
                active={value.provinces.includes(p)}
                onPress={() => onApply({ provinces: toggle(value.provinces, p), regions: [] })}
              />
            ))}
          </View>

          {value.provinces.length === 1 && REGIONS[value.provinces[0]] && (
            <>
              <Text style={styles.label}>المنطقة</Text>
              <View style={styles.chips}>
                {REGIONS[value.provinces[0]].map((r) => (
                  <Chip
                    key={r}
                    label={r}
                    active={value.regions.includes(r)}
                    onPress={() => onApply({ ...value, regions: toggle(value.regions, r) })}
                  />
                ))}
              </View>
            </>
          )}
        </ScrollView>
        <View style={styles.footer}>
          <Pressable style={styles.resetBtn} onPress={() => onApply({ provinces: [], regions: [] })}>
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
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '70%' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 16, textAlign: 'center' },
  label: { fontSize: 12, fontWeight: '800', color: '#6b7280', marginBottom: 8, marginTop: 4 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 14 },
  chipActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  chipText: { fontSize: 13, color: '#374151', fontWeight: '700' },
  chipTextActive: { color: '#22A652' },
  footer: { flexDirection: 'row', gap: 10, marginTop: 12 },
  resetBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  resetText: { color: '#374151', fontWeight: '800' },
  applyBtn: { flex: 2, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  applyText: { color: 'white', fontWeight: '900' },
});
