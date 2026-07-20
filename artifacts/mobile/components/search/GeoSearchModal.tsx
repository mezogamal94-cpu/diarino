import { View, Text, Pressable, Modal, ActivityIndicator, StyleSheet, Platform } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';
import { useState } from 'react';
import * as Location from 'expo-location';

export type GeoPoint = { lat: number; lng: number; radiusKm: number } | null;

const RADII = [5, 10, 20, 50];

type Props = { visible: boolean; value: GeoPoint; onApply: (g: GeoPoint) => void; onClose: () => void };

export function GeoSearchModal({ visible, value, onApply, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [radius, setRadius] = useState(value?.radiusKm ?? 10);
  const [point, setPoint] = useState<{ lat: number; lng: number } | null>(
    value ? { lat: value.lat, lng: value.lng } : null
  );

  async function getLocation() {
    if (Platform.OS === 'web') {
      setError('البحث الجغرافي يتطلب تطبيق Expo Go على هاتفك');
      return;
    }
    setLoading(true);
    setError('');
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      setError('يرجى السماح للتطبيق بالوصول لموقعك');
      setLoading(false);
      return;
    }
    const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    setPoint({ lat: loc.coords.latitude, lng: loc.coords.longitude });
    setLoading(false);
  }

  function apply() {
    if (!point) return;
    onApply({ lat: point.lat, lng: point.lng, radiusKm: radius });
    onClose();
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <View style={styles.sheet}>
        <View style={styles.handle} />
        <Text style={styles.heading}>البحث بالموقع الجغرافي</Text>

        <Pressable style={[styles.locBtn, loading && styles.locBtnLoading]} onPress={getLocation} disabled={loading}>
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <Circle cx={12} cy={12} r={3} />
              <Path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </Svg>
          )}
          <Text style={styles.locBtnText}>
            {loading ? 'جاري تحديد الموقع...' : point ? 'تحديث موقعي' : 'استخدم موقعي الحالي'}
          </Text>
        </Pressable>

        {!!error && <Text style={styles.error}>{error}</Text>}

        {point && (
          <View style={styles.pointInfo}>
            <Svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#22A652" strokeWidth={2}>
              <Circle cx={12} cy={12} r={3} /><Path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
            </Svg>
            <Text style={styles.pointText}>تم تحديد موقعك ({point.lat.toFixed(4)}, {point.lng.toFixed(4)})</Text>
          </View>
        )}

        <Text style={styles.label}>نطاق البحث</Text>
        <View style={styles.radii}>
          {RADII.map((r) => (
            <Pressable
              key={r}
              style={[styles.radiusBtn, radius === r && styles.radiusBtnActive]}
              onPress={() => setRadius(r)}
            >
              <Text style={[styles.radiusBtnText, radius === r && styles.radiusBtnTextActive]}>{r} كم</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.footer}>
          <Pressable style={styles.clearBtn} onPress={() => { onApply(null); onClose(); }}>
            <Text style={styles.clearText}>إزالة</Text>
          </Pressable>
          <Pressable style={[styles.applyBtn, !point && styles.applyBtnDisabled]} onPress={apply} disabled={!point}>
            <Text style={styles.applyText}>تطبيق</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 16 },
  heading: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 20, textAlign: 'center' },
  locBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#22A652', borderRadius: 14, paddingVertical: 14 },
  locBtnLoading: { backgroundColor: '#16a34a' },
  locBtnText: { color: 'white', fontWeight: '900', fontSize: 14 },
  error: { marginTop: 10, color: '#ef4444', fontSize: 12, fontWeight: '700', textAlign: 'center' },
  pointInfo: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#ECFDF5', borderRadius: 10, padding: 10, marginTop: 12 },
  pointText: { color: '#065F46', fontSize: 12, fontWeight: '700' },
  label: { fontSize: 12, fontWeight: '800', color: '#6b7280', marginTop: 18, marginBottom: 10 },
  radii: { flexDirection: 'row', gap: 8 },
  radiusBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 10, paddingVertical: 10, alignItems: 'center' },
  radiusBtnActive: { borderColor: '#22A652', backgroundColor: '#ECFDF5' },
  radiusBtnText: { fontSize: 13, fontWeight: '700', color: '#374151' },
  radiusBtnTextActive: { color: '#22A652' },
  footer: { flexDirection: 'row', gap: 10, marginTop: 20 },
  clearBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  clearText: { color: '#374151', fontWeight: '800' },
  applyBtn: { flex: 2, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  applyBtnDisabled: { backgroundColor: '#9ca3af' },
  applyText: { color: 'white', fontWeight: '900' },
});
