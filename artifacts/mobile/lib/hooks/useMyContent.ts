import { useState, useEffect } from 'react';
import { Property } from '@/lib/types';
import { PropertyRequest } from '@/lib/types';
import { SavedLive } from '@/data/saved-live-types';

let myAds: Property[] = [];
let myRequests: PropertyRequest[] = [];
let savedLives: SavedLive[] = [];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export function addMyAd(ad: Property) {
  myAds = [ad, ...myAds];
  notify();
}

export function addMyRequest(req: PropertyRequest) {
  myRequests = [req, ...myRequests];
  notify();
}

export function addSavedLive(live: SavedLive) {
  savedLives = [live, ...savedLives];
  notify();
}

export function useMyContent() {
  const [, rerender] = useState({});

  useEffect(() => {
    const fn = () => rerender({});
    listeners.add(fn);
    return () => { listeners.delete(fn); };
  }, []);

  function removeMyAd(id: string) {
    myAds = myAds.filter((a) => a.id !== id);
    notify();
  }

  function removeMyRequest(id: string) {
    myRequests = myRequests.filter((r) => r.id !== id);
    notify();
  }

  function togglePinAd(id: string) {
    myAds = myAds.map((a) => (a.id === id ? { ...a, pinned: !a.pinned } : a));
    notify();
  }

  function togglePinLive(id: string) {
    savedLives = savedLives.map((l) =>
      l.id === id ? { ...l, pinned: !l.pinned } : l
    );
    notify();
  }

  function togglePublicLive(id: string) {
    savedLives = savedLives.map((l) =>
      l.id === id ? { ...l, publishedPublic: !l.publishedPublic } : l
    );
    notify();
  }

  function removeSavedLive(id: string) {
    savedLives = savedLives.filter((l) => l.id !== id);
    notify();
  }

  return {
    myAds,
    myRequests,
    savedLives,
    removeMyAd,
    removeMyRequest,
    togglePinAd,
    togglePinLive,
    togglePublicLive,
    removeSavedLive,
  };
}
