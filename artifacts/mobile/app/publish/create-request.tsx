import { router } from 'expo-router';
import { View, Text, Pressable, ScrollView, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { PropertyRequest } from '@/lib/types';
import { addMyRequest } from '@/lib/hooks/useMyContent';

const TYPES = ['شقة', 'فيلا', 'دوبلكس', 'شاليه', 'أرض', 'محل تجاري', 'مكتب'];
const PROVINCES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الساحل الشمالي'];

export default function CreateRequestScreen() {
  const insets = useSafeAreaInsets();
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [type, setType] = useState('شقة');
  const [province, setProvince] = useState('القاهرة');
  const [location, setLocation] = useState('');
  const [priceMax, setPriceMax] = useState('');
  const [rooms, setRooms] = useState('');
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');

  function submit() {
    if (!location.trim()) return;
    const id = `req_${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
    const req: PropertyRequest = {
      id,
      type,
      purpose,
      province,
      location: location.trim(),
      priceMax: priceMax ? Number(priceMax) : undefined,
      rooms: rooms || '-',
      area: area || undefined,
      description: description.trim() || `أبحث عن ${type} ${purpose === 'sale' ? 'للشراء' : 'للإيجار'} في ${province}`,
      requesterName: 'أنا',
      offers: 0,
    };
    addMyRequest(req);
    router.push({ pathname: '/(tabs)/requests' });
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth={2.5}>
            <Path d="M15 18l-6-6 6-6" />
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>طلب عقار</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Section label="الغرض">
          <View style={styles.chips}>
            <Chip label="شراء" active={purpose === 'sale'} onPress={() => setPurpose('sale')} />
            <Chip label="إيجار" active={purpose === 'rent'} onPress={() => setPurpose('rent')} />
          </View>
        </Section>
        <Section label="النوع">
          <View style={styles.chips}>
            {TYPES.map((t) => <Chip key={t} label={t} active={type === t} onPress={() => setType(t)} />)}
          </View>
        </Section>
        <Section label="المحافظة">
          <View style={styles.chips}>
            {PROVINCES.map((p) => <Chip key={p} label={p} active={province === p} onPress={() => setProvince(p)} />)}
          </View>
        </Section>
        <Section label="المنطقة المطلوبة *">
          <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="مثال: مدينة نصر، الزمالك" placeholderTextColor="#9ca3af" />
        </Section>
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Section label="الحد الأقصى للسعر">
              <TextInput style={styles.input} value={priceMax} onChangeText={setPriceMax} placeholder="ج.م" placeholderTextColor="#9ca3af" keyboardType="numeric" />
            </Section>
          </View>
          <View style={{ flex: 1 }}>
            <Section label="عدد الغرف">
              <TextInput style={styles.input} value={rooms} onChangeText={setRooms} placeholder="مثال: 3" placeholderTextColor="#9ca3af" keyboardType="numeric" />
            </Section>
          </View>
        </View>
        <Section label="المساحة المطلوبة (م²)">
          <TextInput style={styles.input} value={area} onChangeText={setArea} placeholder="مثال: 150-200" placeholderTextColor="#9ca3af" />
        </Section>
        <Section label="تفاصيل إضافية">
          <TextInput
            style={[styles.input, styles.textarea]}
            value={description}
            onChangeText={setDescription}
            placeholder="اذكر أي تفاصيل مهمة..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
          />
        </Section>
        <Pressable style={[styles.submitBtn, !location.trim() && styles.submitBtnDisabled]} onPress={submit} disabled={!location.trim()}>
          <Text style={styles.submitBtnText}>نشر الطلب</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return <View style={styles.section}><Text style={styles.sectionLabel}>{label}</Text>{children}</View>;
}
function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  return (
    <Pressable style={[styles.chip, active && styles.chipActive]} onPress={onPress}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  headerTitle: { fontSize: 15, fontWeight: '900', color: '#111827' },
  scroll: { padding: 16, gap: 4, paddingBottom: 40 },
  row: { flexDirection: 'row', gap: 10 },
  section: { marginBottom: 14 },
  sectionLabel: { fontSize: 12, fontWeight: '800', color: '#374151', marginBottom: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  chip: { borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 999, paddingVertical: 6, paddingHorizontal: 12 },
  chipActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  chipText: { fontSize: 12, color: '#374151', fontWeight: '700' },
  chipTextActive: { color: '#22A652' },
  input: { backgroundColor: '#f9fafb', borderRadius: 10, borderWidth: 1.5, borderColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, color: '#111827' },
  textarea: { height: 90, paddingTop: 10 },
  submitBtn: { marginTop: 8, backgroundColor: '#22A652', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  submitBtnDisabled: { backgroundColor: '#9ca3af' },
  submitBtnText: { color: 'white', fontWeight: '900', fontSize: 15 },
});
