import { useState } from 'react';
import { router } from 'expo-router';
import { View, Text, Pressable, ScrollView, StyleSheet, Linking } from 'react-native';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { PageTopBar } from '@/components/shared/PageTopBar';
import { AccountDropdown } from '@/components/account/AccountDropdown';
import { NotificationsDropdown } from '@/components/notifications/NotificationsDropdown';
import { useNotifications } from '@/lib/hooks/useNotifications';
import { useFavorites } from '@/lib/hooks/useFavorites';
import { supabase } from '@/lib/supabase';

const SUPPORT = '201117107131';
function wa(msg: string) { return `https://wa.me/${SUPPORT}?text=${encodeURIComponent(msg)}`; }

export default function MenuScreen() {
  const [accountMenuVisible, setAccountMenuVisible] = useState(false);
  const [notifMenuVisible, setNotifMenuVisible] = useState(false);
  const notifications = useNotifications();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const { totalCount: favoritesTotalCount } = useFavorites();

  return (
    <View style={styles.container}>
      <PageTopBar
        title="القائمة"
        notifBadgeCount={notifications.totalUnread}
        onOpenNotifications={() => setNotifMenuVisible(true)}
        onOpenAccountMenu={() => setAccountMenuVisible(true)}
      />

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Search */}
        <Pressable style={[styles.card, { backgroundColor: '#1e293b' }]} onPress={() => router.push('/(tabs)/search')}>
          <Svg width={40} height={40} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8}>
            <Circle cx={11} cy={11} r={7} /><Path d="M21 21l-4.3-4.3" />
          </Svg>
          <View style={styles.cardText}>
            <Text style={styles.cardTitle}>ابحث عن عقار</Text>
            <Text style={styles.cardSubtitle}>اشترِ واستأجر بسهولة</Text>
          </View>
        </Pressable>

        {/* Publish + Request */}
        <View style={styles.row}>
          <Pressable style={[styles.card, styles.cardFlex, { backgroundColor: '#22A652' }]} onPress={() => router.push('/publish/create-listing')}>
            <Svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8}>
              <Path d="M12 5v14M5 12h14" />
            </Svg>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>انشر عقارك</Text>
              <Text style={styles.cardSubtitle}>بدون أي رسوم</Text>
            </View>
          </Pressable>
          <Pressable style={[styles.card, styles.cardFlex, { backgroundColor: '#0ea5e9' }]} onPress={() => router.push('/publish/create-request')}>
            <Svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8}>
              <Path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </Svg>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>اطلب عقارك</Text>
              <Text style={styles.cardSubtitle}>والعروض توصلك</Text>
            </View>
          </Pressable>
        </View>

        {/* Legal + Live */}
        <View style={styles.row}>
          <Pressable
            style={[styles.card, styles.cardFlex, { backgroundColor: '#722F37' }]}
            onPress={() => Linking.openURL(wa('مرحباً، أرغب في الاستفسار عن خدمة الاستشارات القانونية للعقارات من تطبيق ديار توك'))}
          >
            <Svg width={34} height={34} viewBox="0 0 24 24" fill="none" stroke="#FDE047" strokeWidth={1.6}>
              <Path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z" />
            </Svg>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>احمي نفسك</Text>
              <Text style={styles.cardSubtitle}>خدمات قانونية متخصصة</Text>
            </View>
          </Pressable>
          <Pressable style={[styles.liveBtn]} onPress={() => router.push('/live/broadcast')}>
            <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
              <Rect x={2} y={7} width={20} height={14} rx={2} /><Path d="M8 2l4 4 4-4" />
            </Svg>
            <Text style={styles.liveBtnText}>اطلع لايف</Text>
          </Pressable>
        </View>

        {/* Ad space */}
        <Pressable
          style={[styles.card, styles.adCard, { backgroundColor: '#F59E0B' }]}
          onPress={() => Linking.openURL(wa('مرحباً، أرغب في حجز مساحة إعلانية داخل تطبيق ديار توك'))}
        >
          <Text style={[styles.cardTitle, { fontSize: 13, textAlign: 'center' }]}>مساحة اعلانية — اعرض هنا</Text>
        </Pressable>

        {/* Repoo + Crane */}
        <View style={styles.row}>
          <Pressable
            style={[styles.card, styles.cardFlex, { backgroundColor: '#334155' }]}
            onPress={() => Linking.openURL(wa('مرحباً، أرغب في الاستفسار عن خدمات التشطيب والديكور (Repoo) من تطبيق ديار توك'))}
          >
            <Svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8}>
              <Path d="M3 21h18M5 21V8l7-4 7 4v13" />
            </Svg>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>Repoo</Text>
              <Text style={styles.cardSubtitle}>تشطيبات وديكور</Text>
            </View>
          </Pressable>
          <Pressable
            style={[styles.card, styles.cardFlex, { backgroundColor: '#7c2d12' }]}
            onPress={() => Linking.openURL(wa('مرحباً، أرغب في طلب خدمة ونش ونقل الأثاث من تطبيق ديار توك'))}
          >
            <Svg width={30} height={30} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={1.8}>
              <Path d="M3 17h4V7H3zM7 17h10l3-5h-6l-2-4H9v9z" />
              <Circle cx={7} cy={19} r={1.5} /><Circle cx={17} cy={19} r={1.5} />
            </Svg>
            <View style={styles.cardText}>
              <Text style={styles.cardTitle}>ونش ونقل أثاث</Text>
              <Text style={styles.cardSubtitle}>عرض سعر فوري</Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>

      <AccountDropdown
        visible={accountMenuVisible}
        onClose={() => setAccountMenuVisible(false)}
        notificationsOn={notificationsOn}
        favoritesCount={favoritesTotalCount}
        onOpenFavorites={() => router.push({ pathname: '/(tabs)/account', params: { tab: 'favorites' } })}
        onOpenMyAccount={() => router.push('/(tabs)/account')}
        onContactUs={() => Linking.openURL(wa('مرحباً'))}
        onToggleNotifications={() => setNotificationsOn((v) => !v)}
        onLogout={() => { supabase.auth.signOut(); router.replace('/'); }}
      />
      <NotificationsDropdown
        visible={notifMenuVisible}
        onClose={() => setNotifMenuVisible(false)}
        activeCat={notifications.activeCat}
        onSwitchCat={notifications.setActiveCat}
        filter={notifications.filter}
        onSetFilter={notifications.setFilter}
        badges={notifications.badges}
        items={notifications.visibleItems}
        onMarkAllRead={notifications.markAllRead}
        onItemPress={(index) => {
          const item = notifications.visibleItems[index];
          notifications.markItemRead(notifications.activeCat, index);
          setNotifMenuVisible(false);
          if (!item?.action) return;
          const a = item.action;
          if (a.type === 'seller') router.push(`/seller/${a.id}`);
          else if (a.type === 'property') router.push(`/property/${a.id}`);
          else if (a.type === 'reel') router.push(`/property/${a.propertyId}`);
          else if (a.type === 'chat') router.push(`/chat/${a.id}`);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  scroll: { padding: 14, gap: 10, paddingBottom: 100 },
  row: { flexDirection: 'row', gap: 10 },
  card: { borderRadius: 16, padding: 16, minHeight: 100, justifyContent: 'flex-end', gap: 8 },
  cardFlex: { flex: 1 },
  adCard: { minHeight: 64, alignItems: 'center', justifyContent: 'center' },
  cardText: { gap: 2 },
  cardTitle: { color: 'white', fontWeight: '900', fontSize: 15 },
  cardSubtitle: { color: 'rgba(255,255,255,0.85)', fontSize: 11.5 },
  liveBtn: {
    width: 90, borderRadius: 16, backgroundColor: '#ef4444',
    alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  liveBtnText: { color: 'white', fontSize: 11, fontWeight: '900' },
});
