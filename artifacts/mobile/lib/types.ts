export type Seller = {
  id: string;
  name: string;
  phone?: string;
  whatsapp?: string;
  avatar?: string;
  verified?: boolean;
};

export type Property = {
  id: string;
  title: string;
  shortTitle?: string;
  price: number;
  type: string;
  purpose: 'sale' | 'rent';
  province: string;
  location: string;
  area: number;
  rooms?: number;
  baths?: number;
  description: string;
  seller: Seller;
  lat?: number;
  lng?: number;
  createdAt?: number;
  pinned?: boolean;
};

export type PropertyRequest = {
  id: string;
  type: string;
  purpose: 'sale' | 'rent';
  province: string;
  location: string;
  priceMax?: number;
  rooms?: string;
  baths?: string;
  area?: string;
  description: string;
  requesterName: string;
  offers?: number;
};

export function fmtPrice(price: number): string {
  if (price >= 1_000_000) {
    const m = price / 1_000_000;
    return (Number.isInteger(m) ? m.toString() : m.toFixed(1)) + ' م';
  }
  if (price >= 1_000) return Math.round(price / 1_000) + ' ك';
  return price.toString();
}
