import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable, FlatList, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { useChats, useChatMessages } from '@/lib/hooks/useChats';

export default function ChatScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const insets = useSafeAreaInsets();
  const { chats } = useChats();
  const { messages, sendMessage } = useChatMessages(id ?? '');
  const [text, setText] = useState('');

  const chat = chats.find((c) => c.id === id);

  function handleSend() {
    if (!text.trim()) return;
    sendMessage(text);
    setText('');
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <Pressable onPress={() => router.back()} hitSlop={8}>
          <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#111827" strokeWidth={2.5}>
            <Path d="M15 18l-6-6 6-6" />
          </Svg>
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={styles.headerName}>{chat?.name ?? 'محادثة'}</Text>
          <Text style={styles.headerSub}>عرض عقار</Text>
        </View>
        <View style={{ width: 22 }} />
      </View>

      <FlatList
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 14, gap: 8, flexGrow: 1, justifyContent: 'flex-end' }}
        ListEmptyComponent={
          <View style={styles.emptyChat}>
            <Text style={styles.emptyChatText}>ابدأ المحادثة</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.sender === 'me' ? styles.bubbleMe : styles.bubbleOther]}>
            <Text style={[styles.bubbleText, item.sender === 'me' ? styles.bubbleTextMe : styles.bubbleTextOther]}>
              {item.text}
            </Text>
            <Text style={[styles.bubbleTime, item.sender === 'me' ? styles.bubbleTimeMe : {}]}>
              {new Date(item.time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        )}
      />

      {/* Input */}
      <View style={[styles.inputBar, { paddingBottom: insets.bottom + 8 }]}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="اكتب رسالتك..."
          placeholderTextColor="#9ca3af"
          multiline
        />
        <Pressable style={[styles.sendBtn, !text.trim() && styles.sendBtnDisabled]} onPress={handleSend} disabled={!text.trim()}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
            <Path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
          </Svg>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9fafb' },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingBottom: 10, backgroundColor: 'white', borderBottomWidth: 1, borderBottomColor: '#f3f4f6' },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 14, fontWeight: '900', color: '#111827' },
  headerSub: { fontSize: 11, color: '#9ca3af' },
  emptyChat: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 60 },
  emptyChatText: { color: '#9ca3af', fontSize: 13, fontWeight: '700' },
  bubble: { maxWidth: '80%', borderRadius: 14, padding: 10 },
  bubbleMe: { alignSelf: 'flex-end', backgroundColor: '#22A652' },
  bubbleOther: { alignSelf: 'flex-start', backgroundColor: 'white' },
  bubbleText: { fontSize: 13, lineHeight: 20 },
  bubbleTextMe: { color: 'white' },
  bubbleTextOther: { color: '#111827' },
  bubbleTime: { fontSize: 10, color: 'rgba(255,255,255,0.7)', marginTop: 3, textAlign: 'right' },
  bubbleTimeMe: { color: 'rgba(255,255,255,0.7)' },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, padding: 12, paddingTop: 8, backgroundColor: 'white', borderTopWidth: 1, borderTopColor: '#f3f4f6' },
  input: { flex: 1, backgroundColor: '#f3f4f6', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 10, fontSize: 13, color: '#111827', maxHeight: 100 },
  sendBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center' },
  sendBtnDisabled: { backgroundColor: '#9ca3af' },
});
