// Cart store — uses zustand + localStorage so it survives reloads.
// Ready to swap to a Supabase `carts` table per authenticated user.
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/data/products";

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
  size?: string;
}

interface CartState {
  items: CartLine[];
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  add: (p: Product, opts?: { color?: string; size?: string; quantity?: number }) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, quantity: number) => void;
  clear: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((s) => ({ isOpen: !s.isOpen })),
      add: (p, opts) =>
        set((s) => {
          const existing = s.items.find((i) => i.productId === p.id);
          const qty = opts?.quantity ?? 1;
          if (existing) {
            return {
              items: s.items.map((i) =>
                i.productId === p.id ? { ...i, quantity: i.quantity + qty } : i,
              ),
              isOpen: true,
            };
          }
          return {
            isOpen: true,
            items: [
              ...s.items,
              {
                productId: p.id,
                slug: p.slug,
                name: p.name,
                image: p.images[0],
                price: p.discountPrice ?? p.price,
                quantity: qty,
                color: opts?.color,
                size: opts?.size,
              },
            ],
          };
        }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.productId !== id) })),
      setQty: (id, quantity) =>
        set((s) => ({
          items: s.items
            .map((i) => (i.productId === id ? { ...i, quantity: Math.max(1, quantity) } : i))
            .filter((i) => i.quantity > 0),
        })),
      clear: () => set({ items: [] }),
    }),
    { name: "maison-cuir-cart" },
  ),
);

export const cartSubtotal = (items: CartLine[]) =>
  items.reduce((acc, i) => acc + i.price * i.quantity, 0);

interface WishlistState {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
}

export const useWishlist = create<WishlistState>()(
  persist(
    (set, get) => ({
      ids: [],
      toggle: (id) =>
        set((s) => ({
          ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id],
        })),
      has: (id) => get().ids.includes(id),
    }),
    { name: "maison-cuir-wishlist" },
  ),
);
