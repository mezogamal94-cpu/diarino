import { useRef } from "react";
import { View, Pressable, StyleSheet, PanResponder } from "react-native";
import Svg, { Path } from "react-native-svg";

// ↔ .reel-seek-bar + seekBarEl + the drag-to-seek / tap-to-seek handlers
// in app-viewer.html. onSeek receives a 0..1 fraction.

type Props = {
  currentSec: number;
  durationSec: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onSeek: (fraction: number) => void;
};

function PlayIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="white">
      <Path d="M5 3l14 9-14 9V3z" />
    </Svg>
  );
}

function PauseIcon() {
  return (
    <Svg width={14} height={14} viewBox="0 0 24 24" fill="white">
      <Path d="M6 4h4v16H6zM14 4h4v16h-4z" />
    </Svg>
  );
}

export function ReelSeekBar({ currentSec, durationSec, isPlaying, onTogglePlay, onSeek }: Props) {
  const trackRef = useRef<View>(null);
  const trackWidthRef = useRef(0);

  const progress = durationSec > 0 ? Math.min(1, currentSec / durationSec) : 0;

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (e) => {
        if (trackWidthRef.current > 0) {
          const x = e.nativeEvent.locationX;
          onSeek(Math.max(0, Math.min(1, x / trackWidthRef.current)));
        }
      },
      onPanResponderMove: (e) => {
        if (trackWidthRef.current > 0) {
          const x = e.nativeEvent.locationX;
          onSeek(Math.max(0, Math.min(1, x / trackWidthRef.current)));
        }
      },
    })
  ).current;

  return (
    <View style={styles.container}>
      <Pressable onPress={onTogglePlay} hitSlop={8} style={styles.playBtn}>
        {isPlaying ? <PauseIcon /> : <PlayIcon />}
      </Pressable>

      <View
        ref={trackRef}
        style={styles.track}
        onLayout={(e) => { trackWidthRef.current = e.nativeEvent.layout.width; }}
        {...panResponder.panHandlers}
      >
        <View style={[styles.fill, { width: `${progress * 100}%` }]} />
        <View style={[styles.thumb, { left: `${progress * 100}%` }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 62,
    left: 16,
    right: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    zIndex: 44,
  },
  playBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "center",
    justifyContent: "center",
  },
  track: {
    flex: 1,
    height: 3,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 2,
    justifyContent: "center",
  },
  fill: {
    height: 3,
    backgroundColor: "white",
    borderRadius: 2,
  },
  thumb: {
    position: "absolute",
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "white",
    top: -4.5,
    marginLeft: -6,
  },
});
