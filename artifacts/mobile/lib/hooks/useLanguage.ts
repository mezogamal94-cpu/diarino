// Simple passthrough translation hook
// All UI is already in Arabic; this hook is the seam for future i18n.
export function useLanguage() {
  const t = (text: string) => text;
  return { t, lang: 'ar' };
}
