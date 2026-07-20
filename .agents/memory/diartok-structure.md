---
name: Diartok app structure
description: Key decisions and patterns for the Diartok (ديار توك) Egyptian real estate Expo app.
---

## Core decisions
- **No backend/DB** — AsyncStorage for persistence (favorites, current user name). Module-level singleton stores for my-content and notifications (re-render via listener sets).
- **Supabase stub** at `lib/supabase.ts` — `auth.signOut()` no-op until real credentials added.
- **Brand color** `#22A652` (Egyptian green). Black (`#000`) for reel screen.
- **Tab bar** — `isLiquidGlassAvailable()` gates NativeTabs (SF symbols) vs Classic Tabs (SVG icons). Both in `app/(tabs)/_layout.tsx`.
- **Arabic-only UI** — `useLanguage` is a passthrough stub; all strings already Arabic.

## Gotcha: Arabic object keys with spaces
Object keys containing Arabic + space (e.g. `توين هاوس`) must be quoted (`'توين هاوس'`) in TypeScript — unquoted multi-word Arabic keys cause Babel parse errors.

## Gotcha: useEffect import
Module-level listener hooks (`useNotifications`, `useFavorites`, etc.) use `useEffect` from React — easy to forget the import when refactoring.

## Route structure
- `(tabs)/index` — Reels (FlatList paginated, dark background)
- `(tabs)/search` — Grid with filter + geo modal
- `(tabs)/menu` — Service cards (publish, request, legal, live, ads, repoo, moving)
- `(tabs)/requests` — Requests board with offer submission
- `(tabs)/account` — Tabbed: إعلاناتي, طلباتي, لايفات, المفضلة
- Stack screens: `property/[id]`, `seller/[id]`, `chat/[id]`, `live/broadcast`, `publish/create-listing`, `publish/create-request`

## Key exports
- `addMyAd(ad)`, `addMyRequest(req)`, `addSavedLive(live)` — module-level store mutators from `useMyContent`
- `getOrCreateRequestChat(requestId, name)`, `sendOfferMessage(chatId, text, whatsapp)` — from `useChats`

**Why:** frontend-only keeps the app zero-config and scannable in Expo Go on any device.
