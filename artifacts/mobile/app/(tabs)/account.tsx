import { useEffect, useMemo, useState } from 'react';
import { router, useLocalSearchParams } from 'expo-router';
import { View, Text, Pressable, ScrollView, StyleSheet, TextInput, Modal, Linking } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import Svg, { Path, Circle, Rect } from 'react-native-svg';
import { properties } from '@/data/mock-properties';
import { REQUESTS } from '@/data/mock-requests';
import { fmtPrice } from '@/lib/types';
import { ReelBackground } from '@/components/reel/ReelBackground';
import { PageTopBar } from '@/components/shared/PageTopBar';
import { AccountDropdown } from '@/components/account/AccountDropdown';
import { NotificationsDropdown } from '@/components/notifications/NotificationsDropdown';
import { useNotifications } from '@/lib/hooks/useNotifications';
import { useFavorites } from '@/lib/hooks/useFavorites';
import { useMyContent } from '@/lib/hooks/useMyContent';
import { AdActionSheet } from '@/components/account/AdActionSheet';
import { LiveActionSheet } from '@/components/account/LiveActionSheet';
import { Property } from '@/lib/types';
import { SavedLive } from '@/data/saved-live-types';
import { useCurrentUser } from '@/lib/hooks/useCurrentUser';
import { supabase } from '@/lib/supabase';

type AccountTab = 'ads' | 'requests' | 'lives' | 'favorites';

export default function AccountScreen() {
  const { tab: tabParam } = useLocalSearchParams<{ tab?: string }>();
  const { displayName } = useCurrentUser();
  const [activeTab, setActiveTab] = useState<AccountTab>('ads');

  useEffect(() => {
    if (tabParam && ['ads', 'requests', 'lives', 'favorites'].includes(tabParam)) {
      setActiveTab(tabParam as AccountTab);
    }
  }, [tabParam]);

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [bio, setBio] = useState('');
  const [bioModalVisible, setBioModalVisible] = useState(false);
  const [bioDraft, setBioDraft] = useState('');
  const [accountMenuVisible, setAccountMenuVisible] = useState(false);
  const [notifMenuVisible, setNotifMenuVisible] = useState(false);
  const notifications = useNotifications();
  const [notificationsOn, setNotificationsOn] = useState(true);
  const { favoriteProperties, favoriteRequests, totalCount, toggleFavoriteProperty, toggleFavoriteRequest } = useFavorites();
  const { myAds, myRequests, savedLives, removeMyAd, removeMyRequest } = useMyContent();
  const [adSheetTarget, setAdSheetTarget] = useState<Property | null>(null);
  const [liveSheetTarget, setLiveSheetTarget] = useState<SavedLive | null>(null);

  const favProps = useMemo(() => properties.filter((p) => favoriteProperties.has(p.id)), [favoriteProperties]);
  const favReqs = useMemo(() => REQUESTS.filter((r) => favoriteRequests.has(r.id)), [favoriteRequests]);

  async function pickAvatar() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) setAvatarUri(result.assets[0].uri);
  }

  return (
    <View style={styles.container}>
      <PageTopBar
        title="حسابي"
        notifBadgeCount={notifications.totalUnread}
        onOpenNotifications={() => setNotifMenuVisible(true)}
        onOpenAccountMenu={() => setAccountMenuVisible(true)}
      />

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Profile header */}
        <View style={styles.profileHeader}>
          <Pressable style={styles.avatar} onPress={pickAvatar}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={StyleSheet.absoluteFill} contentFit="cover" />
            ) : (
              <Text style={styles.avatarText}>{displayName.charAt(0)}</Text>
            )}
            <View style={styles.avatarEditBadge}>
              <Svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={2}>
                <Path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
              </Svg>
            </View>
          </Pressable>
          <Text style={styles.username}>{displayName}</Text>
          <Text style={styles.handle}>@user_diartok</Text>
        </View>

        <Pressable style={styles.bioBox} onPress={() => { setBioDraft(bio); setBioModalVisible(true); }}>
          <Text style={styles.bioText}>{bio || 'اضغط لإضافة نبذة عنك ...'}</Text>
        </Pressable>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TabBtn active={activeTab === 'ads'} label="إعلاناتي" count={myAds.length} onPress={() => setActiveTab('ads')}
            icon={(c) => <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2}><Rect x={3} y={3} width={18} height={18} rx={2} /><Path d="M3 9h18M9 21V9" /></Svg>} />
          <TabBtn active={activeTab === 'requests'} label="طلباتي" count={myRequests.length} onPress={() => setActiveTab('requests')}
            icon={(c) => <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2}><Path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2" /><Rect x={9} y={3} width={6} height={4} rx={1} /></Svg>} />
          <TabBtn active={activeTab === 'lives'} label="لايفات" count={savedLives.length} onPress={() => setActiveTab('lives')}
            icon={(c) => <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2}><Rect x={2} y={7} width={20} height={14} rx={2} /><Path d="M8 2l4 4 4-4" /></Svg>} />
          <TabBtn active={activeTab === 'favorites'} label="المفضلة" count={totalCount} onPress={() => setActiveTab('favorites')}
            icon={(c) => <Svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth={2}><Path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" /></Svg>} />
        </View>

        <View style={styles.content}>
          {/* Ads tab */}
          {activeTab === 'ads' && (
            myAds.length === 0
              ? <EmptyState icon="📋" title="لا توجد إعلانات" subtitle="للنشر: انتقل إلى صفحة القائمة" actionLabel="اذهب للقائمة" onAction={() => router.push('/(tabs)/menu')} />
              : <View style={styles.grid}>
                  {myAds.map((ad) => (
                    <Pressable key={ad.id} style={styles.gridCell} onPress={() => router.push(`/property/${ad.id}`)} onLongPress={() => setAdSheetTarget(ad)}>
                      <ReelBackground index={0} type={ad.type} />
                      <View style={[styles.purposeBadge, { backgroundColor: ad.purpose === 'sale' ? '#22A652' : '#F4673F' }]}>
                        <Text style={styles.purposeBadgeText}>{ad.purpose === 'sale' ? 'بيع' : 'إيجار'}</Text>
                      </View>
                      <View style={styles.priceTag}><Text style={styles.priceTagText}>{fmtPrice(ad.price)} ج.م</Text></View>
                      <Pressable style={styles.moreBtn} onPress={(e) => { e.stopPropagation(); setAdSheetTarget(ad); }} hitSlop={6}>
                        <Text style={styles.moreBtnText}>⋮</Text>
                      </Pressable>
                    </Pressable>
                  ))}
                </View>
          )}

          {/* Requests tab */}
          {activeTab === 'requests' && (
            myRequests.length === 0
              ? <EmptyState icon="📋" title="لا توجد طلبات" />
              : <View style={styles.list}>
                  {myRequests.map((r) => (
                    <View key={r.id} style={styles.listCard}>
                      <View style={styles.listCardTop}>
                        <Text style={styles.listCardTitle}>{r.type} {r.purpose === 'sale' ? 'للبيع' : 'للإيجار'}</Text>
                        <Text style={styles.listCardPrice}>حتى {r.priceMax ? fmtPrice(r.priceMax) : '—'} ج.م</Text>
                      </View>
                      <Text style={styles.listCardLoc}>📍 {r.province} · {r.location}</Text>
                      <Pressable style={styles.removeBtn} onPress={() => removeMyRequest(r.id)}>
                        <Text style={styles.removeBtnText}>🗑️ حذف</Text>
                      </Pressable>
                    </View>
                  ))}
                </View>
          )}

          {/* Lives tab */}
          {activeTab === 'lives' && (
            savedLives.length === 0
              ? <EmptyState icon="🎬" title="لا توجد لايفات محفوظة" actionLabel="بدء بث مباشر" onAction={() => router.push('/live/broadcast')} />
              : <View style={styles.grid}>
                  {savedLives.map((live) => (
                    <Pressable key={live.id} style={styles.gridCell} onLongPress={() => setLiveSheetTarget(live)}>
                      <View style={[StyleSheet.absoluteFill, { backgroundColor: '#111827', alignItems: 'center', justifyContent: 'center' }]}>
                        <Text style={{ fontSize: 26 }}>🎬</Text>
                      </View>
                      <View style={styles.priceTag}><Text style={styles.priceTagText} numberOfLines={1}>{live.title}</Text></View>
                      <Pressable style={styles.moreBtn} onPress={() => setLiveSheetTarget(live)} hitSlop={6}>
                        <Text style={styles.moreBtnText}>⋮</Text>
                      </Pressable>
                    </Pressable>
                  ))}
                </View>
          )}

          {/* Favorites tab */}
          {activeTab === 'favorites' && (
            favProps.length === 0 && favReqs.length === 0
              ? <EmptyState icon="⭐" title="لا توجد عناصر في المفضلة" />
              : <View style={styles.list}>
                  {favProps.length > 0 && <>
                    <Text style={styles.sectionLabel}>🏠 إعلانات ({favProps.length})</Text>
                    {favProps.map((p) => (
                      <Pressable key={p.id} style={styles.listCard} onPress={() => router.push(`/property/${p.id}`)}>
                        <View style={styles.listCardTop}>
                          <Text style={styles.listCardTitle} numberOfLines={1}>{p.shortTitle || p.title}</Text>
                          <Text style={styles.listCardPrice}>{fmtPrice(p.price)} ج.م {p.purpose === 'rent' ? '/ شهر' : ''}</Text>
                        </View>
                        <Text style={styles.listCardLoc}>📍 {p.province} · {p.location}</Text>
                        <Pressable style={styles.removeBtn} onPress={() => toggleFavoriteProperty(p.id)}>
                          <Text style={styles.removeBtnText}>⭐ إزالة من المفضلة</Text>
                        </Pressable>
                      </Pressable>
                    ))}
                  </>}
                  {favReqs.length > 0 && <>
                    <Text style={[styles.sectionLabel, { marginTop: 16 }]}>📋 الطلبات ({favReqs.length})</Text>
                    {favReqs.map((r) => (
                      <View key={r.id} style={styles.listCard}>
                        <View style={styles.listCardTop}>
                          <Text style={styles.listCardTitle}>{r.type} {r.purpose === 'sale' ? 'للبيع' : 'للإيجار'}</Text>
                          <Text style={styles.listCardPrice}>حتى {r.priceMax ? fmtPrice(r.priceMax) : '—'} ج.م</Text>
                        </View>
                        <Text style={styles.listCardLoc}>📍 {r.province} · {r.location}</Text>
                        <Pressable style={styles.removeBtn} onPress={() => toggleFavoriteRequest(r.id)}>
                          <Text style={styles.removeBtnText}>⭐ إزالة من المفضلة</Text>
                        </Pressable>
                      </View>
                    ))}
                  </>}
                </View>
          )}
        </View>
      </ScrollView>

      {/* Bio modal */}
      <Modal visible={bioModalVisible} transparent animationType="fade" onRequestClose={() => setBioModalVisible(false)}>
        <Pressable style={styles.bioBackdrop} onPress={() => setBioModalVisible(false)} />
        <View style={styles.bioModal}>
          <Text style={styles.bioModalTitle}>نبذة عنك</Text>
          <TextInput
            style={styles.bioInput}
            value={bioDraft}
            onChangeText={setBioDraft}
            placeholder="اكتب نبذة قصيرة..."
            placeholderTextColor="#9ca3af"
            multiline
            maxLength={150}
          />
          <Pressable style={styles.bioSaveBtn} onPress={() => { setBio(bioDraft.trim()); setBioModalVisible(false); }}>
            <Text style={styles.bioSaveBtnText}>حفظ</Text>
          </Pressable>
        </View>
      </Modal>

      <AccountDropdown
        visible={accountMenuVisible}
        onClose={() => setAccountMenuVisible(false)}
        notificationsOn={notificationsOn}
        favoritesCount={totalCount}
        onOpenFavorites={() => setActiveTab('favorites')}
        onOpenMyAccount={() => {}}
        onContactUs={() => Linking.openURL('https://wa.me/201117107131')}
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
      <AdActionSheet visible={!!adSheetTarget} ad={adSheetTarget} onClose={() => setAdSheetTarget(null)} />
      <LiveActionSheet visible={!!liveSheetTarget} live={liveSheetTarget} onClose={() => setLiveSheetTarget(null)} />
    </View>
  );
}

function TabBtn({ active, label, count, icon, onPress }: { active: boolean; label: string; count: number; icon: (color: string) => React.ReactElement; onPress: () => void }) {
  const color = active ? '#22A652' : '#6b7280';
  return (
    <Pressable style={[styles.tab, active && styles.tabActive]} onPress={onPress}>
      {icon(color)}
      <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>{label}</Text>
      <Text style={[styles.tabCount, active && styles.tabCountActive]}>{count}</Text>
    </Pressable>
  );
}

function EmptyState({ icon, title, subtitle, actionLabel, onAction }: { icon: string; title: string; subtitle?: string; actionLabel?: string; onAction?: () => void }) {
  return (
    <View style={styles.emptyState}>
      <Text style={styles.emptyIcon}>{icon}</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      {!!subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
      {!!actionLabel && onAction && (
        <Pressable style={styles.emptyActionBtn} onPress={onAction}>
          <Text style={styles.emptyActionBtnText}>{actionLabel}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  profileHeader: { alignItems: 'center', paddingTop: 24, paddingBottom: 12 },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: '#22A652', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' },
  avatarText: { color: 'white', fontWeight: '900', fontSize: 30 },
  avatarEditBadge: { position: 'absolute', bottom: 2, right: 2, width: 24, height: 24, borderRadius: 12, backgroundColor: '#374151', alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: 'white' },
  username: { marginTop: 10, fontSize: 17, fontWeight: '900', color: '#111827' },
  handle: { fontSize: 12, color: '#9ca3af', marginTop: 2 },
  bioBox: { marginHorizontal: 20, marginBottom: 16, backgroundColor: '#f9fafb', borderRadius: 12, padding: 12 },
  bioText: { fontSize: 13, color: '#6b7280', textAlign: 'center' },
  tabs: { flexDirection: 'row', borderTopWidth: 1, borderBottomWidth: 1, borderColor: '#f3f4f6' },
  tab: { flex: 1, alignItems: 'center', paddingVertical: 10, gap: 2, borderBottomWidth: 2, borderBottomColor: 'transparent' },
  tabActive: { borderBottomColor: '#22A652' },
  tabLabel: { fontSize: 9.5, fontWeight: '700', color: '#9ca3af' },
  tabLabelActive: { color: '#22A652' },
  tabCount: { fontSize: 10, fontWeight: '900', color: '#9ca3af' },
  tabCountActive: { color: '#22A652' },
  content: { padding: 14 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  gridCell: { width: '47%', aspectRatio: 0.9, borderRadius: 12, overflow: 'hidden', position: 'relative' },
  purposeBadge: { position: 'absolute', top: 8, right: 8, borderRadius: 999, paddingVertical: 3, paddingHorizontal: 8 },
  purposeBadgeText: { color: 'white', fontSize: 9, fontWeight: '900' },
  priceTag: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'rgba(0,0,0,0.6)', paddingVertical: 5, paddingHorizontal: 8 },
  priceTagText: { color: 'white', fontSize: 10, fontWeight: '900' },
  moreBtn: { position: 'absolute', top: 4, left: 4, width: 26, height: 26, borderRadius: 13, backgroundColor: 'rgba(0,0,0,0.4)', alignItems: 'center', justifyContent: 'center' },
  moreBtnText: { color: 'white', fontSize: 16, fontWeight: '900', marginTop: -2 },
  list: { gap: 10 },
  listCard: { backgroundColor: '#f9fafb', borderRadius: 14, padding: 14 },
  listCardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  listCardTitle: { fontSize: 13, fontWeight: '800', color: '#111827', flex: 1 },
  listCardPrice: { fontSize: 12, fontWeight: '800', color: '#22A652' },
  listCardLoc: { fontSize: 11.5, color: '#6b7280', marginBottom: 10 },
  removeBtn: { alignSelf: 'flex-start', backgroundColor: '#fee2e2', borderRadius: 8, paddingVertical: 5, paddingHorizontal: 10 },
  removeBtnText: { fontSize: 12, fontWeight: '700', color: '#ef4444' },
  sectionLabel: { fontSize: 13, fontWeight: '800', color: '#374151', marginBottom: 8 },
  bioBackdrop: { flex: 1, backgroundColor: 'rgba(0,0,0,0.4)' },
  bioModal: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'white', borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 24 },
  bioModalTitle: { fontSize: 16, fontWeight: '900', color: '#111827', marginBottom: 14, textAlign: 'center' },
  bioInput: { backgroundColor: '#f9fafb', borderRadius: 12, borderWidth: 1.5, borderColor: '#e5e7eb', paddingHorizontal: 14, paddingVertical: 10, fontSize: 13, color: '#111827', height: 100, textAlignVertical: 'top' },
  bioSaveBtn: { marginTop: 12, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 13, alignItems: 'center' },
  bioSaveBtnText: { color: 'white', fontWeight: '900', fontSize: 14 },
  emptyState: { alignItems: 'center', paddingTop: 40, gap: 10 },
  emptyIcon: { fontSize: 48 },
  emptyTitle: { fontSize: 15, fontWeight: '900', color: '#374151' },
  emptySubtitle: { fontSize: 12, color: '#9ca3af', textAlign: 'center' },
  emptyActionBtn: { marginTop: 6, backgroundColor: '#22A652', borderRadius: 12, paddingVertical: 10, paddingHorizontal: 24 },
  emptyActionBtnText: { color: 'white', fontWeight: '900', fontSize: 13 },
});
