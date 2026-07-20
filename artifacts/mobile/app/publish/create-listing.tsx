import { router } from 'expo-router';
import { View, Text, Pressable, ScrollView, TextInput, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Property } from '@/lib/types';
import { addMyAd } from '@/lib/hooks/useMyContent';

const TYPES = ['شقة', 'فيلا', 'دوبلكس', 'شاليه', 'أرض', 'محل تجاري', 'مكتب', 'استوديو', 'توين هاوس'];
const PROVINCES = ['القاهرة', 'الجيزة', 'الإسكندرية', 'الساحل الشمالي'];

export default function CreateListingScreen() {
  const insets = useSafeAreaInsets();
  const [purpose, setPurpose] = useState<'sale' | 'rent'>('sale');
  const [type, setType] = useState('شقة');
  const [province, setProvince] = useState('القاهرة');
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [area, setArea] = useState('');
  const [rooms, setRooms] = useState('');
  const [description, setDescription] = useState('');

  function publish() {
    if (!location.trim() || !price.trim() || !area.trim()) return;
    const id = `ad_${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
    const newAd: Property = {
      id,
      title: `${type} ${purpose === 'sale' ? 'للبيع' : 'للإيجار'} في ${location}`,
      price: Number(price),
      type,
      purpose,
      province,
      location: location.trim(),
      area: Number(area),
      rooms: rooms ? Number(rooms) : undefined,
      description: description.trim() || `${type} ${purpose === 'sale' ? 'للبيع' : 'للإيجار'} في ${province} - ${location}`,
      seller: { id: 'me', name: 'أنا', verified: false },
      createdAt: Date.now(),
    };
    addMyAd(newAd);
    router.push({ pathname: '/(tabs)/account', params: { tab: 'ads' } });
  }

  const isValid = !!location.trim() && !!price.trim() && !!area.trim();

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth={2.5}>
            <Path d="M15 18l-6-6 6-6" />
          </Svg>
        </Pressable>
        <Text style={styles.headerTitle}>نشر إعلان</Text>
        <View style={{ width: 22 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Section label="نوع العملية">
          <View style={styles.chips}>
            <Chip label="بيع" active={purpose === 'sale'} onPress={() => setPurpose('sale')} />
            <Chip label="إيجار" active={purpose === 'rent'} onPress={() => setPurpose('rent')} />
          </View>
        </Section>

        <Section label="نوع العقار">
          <View style={styles.chips}>
            {TYPES.map((t) => <Chip key={t} label={t} active={type === t} onPress={() => setType(t)} />)}
          </View>
        </Section>

        <Section label="المحافظة">
          <View style={styles.chips}>
            {PROVINCES.map((p) => <Chip key={p} label={p} active={province === p} onPress={() => setProvince(p)} />)}
          </View>
        </Section>

        <Section label="المنطقة *">
          <TextInput style={styles.input} value={location} onChangeText={setLocation} placeholder="مثال: مدينة نصر" placeholderTextColor="#9ca3af" />
        </Section>

        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Section label="السعر *">
              <TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="بالجنيه" placeholderTextColor="#9ca3af" keyboardType="numeric" />
            </Section>
          </View>
          <View style={{ flex: 1 }}>
            <Section label="المساحة (م²) *">
              <TextInput style={styles.input} value={area} onChangeText={setArea} placeholder="م²" placeholderTextColor="#9ca3af" keyboardType="numeric" />
            </Section>
          </View>
        </View>

        <Section label="عدد الغرف (اختياري)">
          <TextInput style={styles.input} value={rooms} onChangeText={setRooms} placeholder="عدد الغرف" placeholderTextColor="#9ca3af" keyboardType="numeric" />
        </Section>

        <Section label="وصف العقار (اختياري)">
          <TextInput
            style={[styles.input, styles.textarea]}
            value={description}
            onChangeText={setDescription}
            placeholder="أضف وصفاً تفصيلياً..."
            placeholderTextColor="#9ca3af"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </Section>

        <Pressable style={[styles.publishBtn, !isValid && styles.publishBtnDisabled]} onPress={publish} disabled={!isValid}>
          <Text style={styles.publishBtnText}>نشر الإعلان</Text>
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
  textarea: { height: 100, paddingTop: 10 },
  publishBtn: { marginTop: 8, backgroundColor: '#22A652', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  publishBtnDisabled: { backgroundColor: '#9ca3af' },
  publishBtnText: { color: 'white', fontWeight: '900', fontSize: 15 },
});
