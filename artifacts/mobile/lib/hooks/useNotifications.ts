import { useState, useCallback, useEffect } from 'react';

type NotificationAction =
  | { type: 'seller'; id: string }
  | { type: 'property'; id: string }
  | { type: 'reel'; propertyId: string }
  | { type: 'chat'; id: string };

export type NotificationItem = {
  id: string;
  title: string;
  body: string;
  read: boolean;
  time: string;
  action?: NotificationAction;
};

type Category = 'properties' | 'requests' | 'system';
type Filter = 'all' | 'unread';

const INITIAL: Record<Category, NotificationItem[]> = {
  properties: [
    { id: 'n1', title: 'شقة جديدة في مدينة نصر', body: 'تمت إضافة شقة 3 غرف بسعر مناسب في منطقتك.', read: false, time: 'منذ 5 دقائق', action: { type: 'property', id: 'p1' } },
    { id: 'n2', title: 'فيلا في الشيخ زايد', body: 'عرض مميز: فيلا بحديقة بسعر أقل من السوق.', read: false, time: 'منذ ساعة', action: { type: 'property', id: 'p2' } },
    { id: 'n3', title: 'تحديث إعلانك', body: 'تم تحديث سعر إعلان شقة مدينة نصر.', read: true, time: 'أمس', action: { type: 'property', id: 'p1' } },
  ],
  requests: [
    { id: 'n4', title: 'عرض جديد على طلبك', body: 'تلقيت عرضاً لطلب شقة مدينة نصر.', read: false, time: 'منذ 10 دقائق', action: { type: 'chat', id: 'chat_r1' } },
    { id: 'n5', title: 'طلب مطابق لعقارك', body: 'يبحث شخص ما عن عقار مماثل لما لديك.', read: true, time: 'منذ يومين', action: { type: 'reel', propertyId: 'p4' } },
  ],
  system: [
    { id: 'n6', title: 'مرحباً بك في ديار توك!', body: 'اكتشف أفضل العقارات في مصر عبر ريلز تفاعلية.', read: true, time: 'منذ أسبوع' },
  ],
};

let state: Record<Category, NotificationItem[]> = {
  properties: [...INITIAL.properties],
  requests: [...INITIAL.requests],
  system: [...INITIAL.system],
};
const listeners = new Set<() => void>();
function notify() { listeners.forEach((l) => l()); }

export function useNotifications() {
  const [, rerender] = useState({});
  const [activeCat, setActiveCat] = useState<Category>('properties');
  const [filter, setFilter] = useState<Filter>('all');

  useEffect(() => {
    const fn = () => rerender({});
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  const badges: Record<Category, number> = {
    properties: state.properties.filter((i) => !i.read).length,
    requests: state.requests.filter((i) => !i.read).length,
    system: state.system.filter((i) => !i.read).length,
  };

  const totalUnread = badges.properties + badges.requests + badges.system;

  const visibleItems =
    filter === 'unread'
      ? state[activeCat].filter((i) => !i.read)
      : state[activeCat];

  const markAllRead = useCallback(() => {
    state[activeCat] = state[activeCat].map((i) => ({ ...i, read: true }));
    notify();
  }, [activeCat]);

  const markItemRead = useCallback((cat: Category, index: number) => {
    state[cat] = state[cat].map((item, i) =>
      i === index ? { ...item, read: true } : item
    );
    notify();
  }, []);

  return {
    activeCat,
    setActiveCat,
    filter,
    setFilter,
    badges,
    visibleItems,
    totalUnread,
    markAllRead,
    markItemRead,
  };
}
