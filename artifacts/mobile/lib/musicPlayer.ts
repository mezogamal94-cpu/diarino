// ↔ maybePlayReelMusicFor() / stopReelMusic() in app-viewer.html.
// On the web version, music playback uses an <audio> element controlled by
// JS. On native, expo-av's Audio API is the equivalent — but since all
// mock properties have `music: null`, this module is a no-op stub until
// real music tracks are added. The interface is kept identical to what
// ReelCard expects so the wiring is already in place.

let currentPropertyId: string | null = null;

export function startReelMusic(propertyId: string, _track: string | null): void {
  if (!_track) return;
  if (currentPropertyId === propertyId) return; // already playing this one
  currentPropertyId = propertyId;
  // TODO: load and play via expo-av Audio when real tracks are provided
  // Example:
  //   const { sound } = await Audio.Sound.createAsync({ uri: _track });
  //   await sound.playAsync();
}

export function stopReelMusic(): void {
  if (!currentPropertyId) return;
  currentPropertyId = null;
  // TODO: stop/unload expo-av Audio instance when real tracks are provided
}
