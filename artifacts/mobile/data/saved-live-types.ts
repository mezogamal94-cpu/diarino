export type SavedLive = {
  id: string;
  title: string;
  posterUrl?: string;
  pinned?: boolean;
  publishedPublic?: boolean;
  duration?: number; // seconds
  views?: number;
};
