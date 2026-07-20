import { router } from 'expo-router';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { addSavedLive } from '@/lib/hooks/useMyContent';

export default function BroadcastScreen() {
  const insets = useSafeAreaInsets();
  const [isLive, setIsLive] = useState(false);
  const [viewers] = useState(0);

  function startLive() { setIsLive(true); }

  function endLive() {
    const id = `live_${Date.now()}${Math.random().toString(36).slice(2, 6)}`;
    addSavedLive({
      id,
      title: `بث مباشر ${new Date().toLocaleDateString('ar-EG')}`,
      publishedPublic: false,
    });
    router.push({ pathname: '/(tabs)/account', params: { tab: 'lives' } });
  }

  return (
    <View style={[styles.container]}>
      {/* Dark camera preview placeholder */}
      <View style={styles.preview}>
        <Svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth={1.5}>
          <Rect x={2} y={7} width={20} height={14} rx={2} /><Path d="M8 2l4 4 4-4" />
        </Svg>
        <Text style={styles.previewText}>
          {isLive ? 'البث الآن يتطلب تصريح الكاميرا على الجهاز الفعلي' : 'معاينة الكاميرا'}
        </Text>
      </View>

      {/* Top bar */}
      <View style={[styles.topBar, { top: insets.top + 8 }]}>
        <Pressable style={styles.closeBtn} onPress={() => router.back()}>
          <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2.5}>
            <Path d="M18 6L6 18M6 6l12 12" />
          </Svg>
        </Pressable>
        {isLive && (
          <View style={styles.liveIndicator}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>مباشر</Text>
            <Text style={styles.viewersText}>· {viewers} مشاهد</Text>
          </View>
        )}
      </View>

      {/* Bottom controls */}
      <View style={[styles.bottomControls, { paddingBottom: insets.bottom + 16 }]}>
        {!isLive ? (
          <>
            <Text style={styles.readyText}>جاهز للبث؟</Text>
            <Text style={styles.readySubText}>سيتمكن متابعوك من مشاهدة عقاراتك مباشرة</Text>
            <Pressable style={styles.goLiveBtn} onPress={startLive}>
              <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
                <Circle cx={12} cy={12} r={10} />
                <Rect x={9} y={9} width={2} height={6} /><Rect x={13} y={9} width={2} height={6} />
              </Svg>
              <Text style={styles.goLiveBtnText}>ابدأ البث المباشر</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.liveTimerText}>00:00</Text>
            <Pressable style={styles.endLiveBtn} onPress={endLive}>
              <Text style={styles.endLiveBtnText}>إنهاء البث</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0a0a' },
  preview: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  previewText: { color: 'rgba(255,255,255,0.4)', fontSize: 13, textAlign: 'center', maxWidth: 220 },
  topBar: { position: 'absolute', left: 0, right: 0, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, gap: 12 },
  closeBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.15)', alignItems: 'center', justifyContent: 'center' },
  liveIndicator: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: '#ef4444', borderRadius: 20, paddingVertical: 5, paddingHorizontal: 12 },
  liveDot: { width: 7, height: 7, borderRadius: 4, backgroundColor: 'white' },
  liveText: { color: 'white', fontSize: 12, fontWeight: '900' },
  viewersText: { color: 'rgba(255,255,255,0.8)', fontSize: 11 },
  bottomControls: { padding: 24, alignItems: 'center', gap: 12 },
  readyText: { color: 'white', fontSize: 20, fontWeight: '900' },
  readySubText: { color: 'rgba(255,255,255,0.6)', fontSize: 13, textAlign: 'center' },
  goLiveBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: '#ef4444', borderRadius: 999, paddingVertical: 14, paddingHorizontal: 32, marginTop: 8 },
  goLiveBtnText: { color: 'white', fontWeight: '900', fontSize: 15 },
  liveTimerText: { color: 'white', fontSize: 28, fontWeight: '900', fontVariant: ['tabular-nums'] },
  endLiveBtn: { backgroundColor: 'rgba(239,68,68,0.2)', borderWidth: 1.5, borderColor: '#ef4444', borderRadius: 999, paddingVertical: 12, paddingHorizontal: 32 },
  endLiveBtnText: { color: '#ef4444', fontWeight: '900', fontSize: 14 },
});
