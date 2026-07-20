import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

const PROPS_KEY = '@diartok/fav_props';
const REQS_KEY = '@diartok/fav_reqs';

let favProps = new Set<string>();
let favReqs = new Set<string>();
let loaded = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

async function loadOnce() {
  if (loaded) return;
  loaded = true;
  const [p, r] = await Promise.all([
    AsyncStorage.getItem(PROPS_KEY),
    AsyncStorage.getItem(REQS_KEY),
  ]);
  if (p) favProps = new Set(JSON.parse(p) as string[]);
  if (r) favReqs = new Set(JSON.parse(r) as string[]);
  notify();
}

export function useFavorites() {
  const [, rerender] = useState({});

  useEffect(() => {
    const fn = () => rerender({});
    listeners.add(fn);
    loadOnce();
    return () => { listeners.delete(fn); };
  }, []);

  function toggleFavoriteProperty(id: string) {
    const next = new Set(favProps);
    next.has(id) ? next.delete(id) : next.add(id);
    favProps = next;
    AsyncStorage.setItem(PROPS_KEY, JSON.stringify([...favProps]));
    notify();
  }

  function toggleFavoriteRequest(id: string) {
    const next = new Set(favReqs);
    next.has(id) ? next.delete(id) : next.add(id);
    favReqs = next;
    AsyncStorage.setItem(REQS_KEY, JSON.stringify([...favReqs]));
    notify();
  }

  return {
    favoriteProperties: favProps,
    favoriteRequests: favReqs,
    totalCount: favProps.size + favReqs.size,
    toggleFavoriteProperty,
    toggleFavoriteRequest,
  };
}
