import { View, Text, Pressable, Modal, ScrollView, StyleSheet } from 'react-native';

export type SearchFilters = {
  purpose: 'all' | 'sale' | 'rent';
  type: string;
  provinces: string[];
  regions: string[];
  priceMin: number;
  priceMax: number;
  areaMin: number;
  areaMax: number;
  minRooms: number;
};

export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
  purpose: 'all',
  type: 'all',
  provinces: [],
  regions: [],
  priceMin: 0,
  priceMax: Infinity,
  areaMin: 0,
  areaMax: Infinity,
  minRooms: 0,
};

const PROVINCES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الساحل الشمالي'];
const REGIONS: Record<string, string[]> = {
  'القاهرة': ['مدينة نصر', 'الزمالك', 'المعادي', 'التجمع الخامس', 'عين شمس', 'الشروق'],
  'الجيزة': ['المهندسين', 'الدقي', 'الشيخ زايد', 'أكتوبر'],
  'الإسكندرية': ['المنتزه', 'الشاطبي', 'سيدي بشر'],
  'الساحل الشمالي': ['مارينا', 'العلمين'],
};
const TYPES = ['شقة', 'فيلا', 'دوبلكس', 'شاليه', 'أرض', 'محل تجاري', 'مكتب', 'استوديو'];
const PRICE_OPTIONS = [
  { label: 'كل الأسعار', min: 0, max: Infinity },
  { label: 'حتى 1 م', min: 0, max: 1_000_000 },
  { label: '1-3 م', min: 1_000_000, max: 3_000_000 },
  { label: '3-7 م', min: 3_000_000, max: 7_000_000 },
  { label: '7 م+', min: 7_000_000, max: Infinity },
];
const AREA_OPTIONS = [
  { label: 'كل المساحات', min: 0, max: Infinity },
  { label: 'حتى 100', min: 0, max: 100 },
  { label: '100-200', min: 100, max: 200 },
  { label: '200-350', min: 200, max: 350 },
  { label: '350+', min: 350, max: Infinity },
];
const ROOMS_OPTIONS = [0, 1, 2, 3, 4, 5];

type Props = { visible: boolean; value: SearchFilters; onApply: (f: SearchFilters) => void; onClose: () => void };

export function SearchFilterModal({ visible, value, onApply, onClose }: Props) {
  function toggle<T>(arr: T[], item: T): T[] {
    return arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.heading}>فلترة البحث</Text>
        <ScrollView showsVerticalScrollIndicator={false}>
          <Section label="الغرض">
            <View style={styles.chips}>
              {(['all', 'sale', 'rent'] as const).map((p) => (
                <Chip key={p} label={p === 'all' ? 'الكل' : p === 'sale' ? 'بيع' : 'إيجار'}
                  active={value.purpose === p} onPress={() => onApply({ ...value, purpose: p })} />
              ))}
            </View>
          </Section>

          <Section label="نوع العقار">
            <View style={styles.chips}>
              <Chip label="الكل" active={value.type === 'all'} onPress={() => onApply({ ...value, type: 'all' })} />
              {TYPES.map((t) => (
                <Chip key={t} label={t} active={value.type === t} onPress={() => onApply({ ...value, type: t })} />
              ))}
            </View>
          </Section>

          <Section label="المحافظة">
            <View style={styles.chips}>
              {PROVINCES.map((p) => (
                <Chip key={p} label={p} active={value.provinces.includes(p)}
                  onPress={() => onApply({ ...value, provinces: toggle(value.provinces, p), regions: [] })} />
              ))}
            </View>
          </Section>

          {value.provinces.length === 1 && REGIONS[value.provinces[0]] && (
            <Section label="المنطقة">
              <View style={styles.chips}>
                {REGIONS[value.provinces[0]].map((r) => (
                  <Chip key={r} label={r} active={value.regions.includes(r)}
                    onPress={() => onApply({ ...value, regions: toggle(value.regions, r) })} />
                ))}
              </View>
            </Section>
          )}

          <Section label="نطاق السعر">
            <View style={styles.chips}>
              {PRICE_OPTIONS.map((o) => (
                <Chip key={o.label} label={o.label}
                  active={value.priceMin === o.min && value.priceMax === o.max}
                  onPress={() => onApply({ ...value, priceMin: o.min, priceMax: o.max })} />
              ))}
            </View>
          </Section>

          <Section label="المساحة (م²)">
            <View style={styles.chips}>
              {AREA_OPTIONS.map((o) => (
                <Chip key={o.label} label={o.label}
                  active={value.areaMin === o.min && value.areaMax === o.max}
                  onPress={() => onApply({ ...value, areaMin: o.min, areaMax: o.max })} />
              ))}
            </View>
          </Section>

          <Section label="عدد الغرف (الحد الأدنى)">
            <View style={styles.chips}>
              {ROOMS_OPTIONS.map((n) => (
                <Chip key={n} label={n === 0 ? 'الكل' : `${n}+`}
                  active={value.minRooms === n}
                  onPress={() => onApply({ ...value, minRooms: n })} />
              ))}
            </View>
          </Section>
        </ScrollView>

        <View style={styles.footer}>
          <Pressable style={styles.resetBtn} onPress={() => onApply(DEFAULT_SEARCH_FILTERS)}>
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

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{label}</Text>
      {children}
    </View>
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
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '85%' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 12, textAlign: 'center' },
  section: { marginBottom: 14 },
  sectionLabel: { fontSize: 12, fontWeight: '800', color: '#6b7280', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 },
  chipActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  chipText: { fontSize: 12, color: '#374151', fontWeight: '700' },
  chipTextActive: { color: '#22A652' },
  footer: { flexDirection: 'row', gap: 10, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  resetBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  resetText: { color: '#374151', fontWeight: '800' },
  applyBtn: { flex: 2, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 12, alignItems: 'center' },
  applyText: { color: 'white', fontWeight: '900' },
});
