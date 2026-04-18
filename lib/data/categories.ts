export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  count: number;
}

export const categories: Category[] = [
  { id: "cat-1", name: "Semua Produk", slug: "all", icon: "🛍️", count: 20 },
  { id: "cat-2", name: "Sepatu", slug: "sepatu", icon: "👟", count: 4 },
  { id: "cat-3", name: "Pakaian", slug: "pakaian", icon: "👕", count: 5 },
  { id: "cat-4", name: "Elektronik", slug: "elektronik", icon: "🎧", count: 5 },
  { id: "cat-5", name: "Tas", slug: "tas", icon: "👜", count: 3 },
  { id: "cat-6", name: "Aksesoris", slug: "aksesoris", icon: "⌚", count: 4 },
];
