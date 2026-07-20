import { StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

type Props = { index: number; type?: string };

const TYPE_COLORS: Record<string, [string, string]> = {
  'شقة':         ['#1e3a5f', '#0f2027'],
  'فيلا':        ['#1a3c2a', '#0a2218'],
  'دوبلكس':      ['#2d1b4e', '#150d2e'],
  'شاليه':       ['#1a3350', '#0d2035'],
  'أرض':         ['#3b2200', '#1e1100'],
  'محل تجاري':   ['#1a1a2e', '#16213e'],
  'مكتب':        ['#1c2b4a', '#0d1b2a'],
  'استوديو':     ['#1f2937', '#111827'],
  'توين هاوس':   ['#1e293b', '#0f172a'],
};

const FALLBACK_PALETTES: [string, string][] = [
  ['#0f2027', '#203a43'],
  ['#1a0533', '#2d0b4e'],
  ['#0d2118', '#1a4030'],
  ['#1e0a00', '#3d1a00'],
  ['#030d1a', '#0a1f35'],
];

export function ReelBackground({ index, type = '' }: Props) {
  const colors = TYPE_COLORS[type] ?? FALLBACK_PALETTES[index % FALLBACK_PALETTES.length];
  return (
    <LinearGradient colors={colors} style={StyleSheet.absoluteFill} start={{ x: 0.3, y: 0 }} end={{ x: 0.7, y: 1 }}>
      {/* Subtle texture overlay */}
      <View style={styles.overlay} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.12)' },
});
