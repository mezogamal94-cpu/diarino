import { View, Text, Pressable, Modal, TextInput, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useState } from 'react';
import { PropertyRequest, fmtPrice } from '@/lib/types';

type Props = {
  visible: boolean;
  request: PropertyRequest | null;
  onClose: () => void;
  onSubmit: (message: string, price: string, whatsapp: string) => void;
};

export function MakeOfferModal({ visible, request, onClose, onSubmit }: Props) {
  const [message, setMessage] = useState('');
  const [price, setPrice] = useState('');
  const [whatsapp, setWhatsapp] = useState('');

  if (!request) return null;

  function submit() {
    if (!message.trim()) return;
    onSubmit(message.trim(), price.trim(), whatsapp.trim());
    setMessage('');
    setPrice('');
    setWhatsapp('');
  }

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.kav}>
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <Text style={styles.heading}>تقديم عرض</Text>

          <View style={styles.reqInfo}>
            <Text style={styles.reqType}>{request.type} {request.purpose === 'sale' ? 'للبيع' : 'للإيجار'}</Text>
            <Text style={styles.reqLoc}>📍 {request.province} · {request.location}</Text>
            {!!request.priceMax && <Text style={styles.reqPrice}>الحد الأقصى: {fmtPrice(request.priceMax)} ج.م</Text>}
          </View>

          <ScrollView keyboardShouldPersistTaps="handled">
            <Field label="رسالتك *" required>
              <TextInput
                style={[styles.input, styles.textarea]}
                value={message}
                onChangeText={setMessage}
                placeholder="اكتب عرضك هنا..."
                placeholderTextColor="#9ca3af"
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </Field>

            <Field label="السعر المقترح (اختياري)">
              <TextInput
                style={styles.input}
                value={price}
                onChangeText={setPrice}
                placeholder="مثال: 2500000"
                placeholderTextColor="#9ca3af"
                keyboardType="numeric"
              />
            </Field>

            <Field label="واتساب (اختياري)">
              <TextInput
                style={styles.input}
                value={whatsapp}
                onChangeText={setWhatsapp}
                placeholder="01xxxxxxxxx"
                placeholderTextColor="#9ca3af"
                keyboardType="phone-pad"
              />
            </Field>
          </ScrollView>

          <View style={styles.footer}>
            <Pressable style={styles.cancelBtn} onPress={onClose}>
              <Text style={styles.cancelText}>إلغاء</Text>
            </Pressable>
            <Pressable style={[styles.submitBtn, !message.trim() && styles.submitBtnDisabled]} onPress={submit} disabled={!message.trim()}>
              <Text style={styles.submitText}>إرسال العرض</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}{required && <Text style={styles.required}> *</Text>}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  kav: { justifyContent: 'flex-end' },
  sheet: { backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '85%' },
  handle: { width: 40, height: 4, borderRadius: 2, backgroundColor: '#e5e7eb', alignSelf: 'center', marginBottom: 14 },
  heading: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 14, textAlign: 'center' },
  reqInfo: { backgroundColor: '#f9fafb', borderRadius: 12, padding: 12, marginBottom: 14, gap: 4 },
  reqType: { fontSize: 13, fontWeight: '900', color: '#111827' },
  reqLoc: { fontSize: 12, color: '#6b7280' },
  reqPrice: { fontSize: 12, fontWeight: '700', color: '#22A652' },
  field: { marginBottom: 14 },
  fieldLabel: { fontSize: 12, fontWeight: '800', color: '#374151', marginBottom: 6 },
  required: { color: '#ef4444' },
  input: { backgroundColor: '#f9fafb', borderRadius: 10, borderWidth: 1.5, borderColor: '#e5e7eb', paddingHorizontal: 12, paddingVertical: 10, fontSize: 13, color: '#111827' },
  textarea: { height: 90, paddingTop: 10 },
  footer: { flexDirection: 'row', gap: 10, marginTop: 8 },
  cancelBtn: { flex: 1, borderWidth: 1.5, borderColor: '#e5e7eb', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  cancelText: { color: '#374151', fontWeight: '800' },
  submitBtn: { flex: 2, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  submitBtnDisabled: { backgroundColor: '#9ca3af' },
  submitText: { color: 'white', fontWeight: '900' },
});
