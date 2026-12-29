import { createContext, useContext, useState, type ReactNode } from 'react';
import { addToCart, clampQuantity, type CartItem } from '@/lib/order';
interface StoreContextValue {
  items: CartItem[]; favorites: string[]; cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleFavorite: (id: string) => void;
  add: (id: string, size: string, quantity: number) => void;
  update: (id: string, size: string, quantity: number) => void;
  remove: (id: string, size: string) => void;
}
const StoreContext = createContext<StoreContextValue | null>(null);
export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const value: StoreContextValue = {
    items, favorites, cartOpen, setCartOpen,
    toggleFavorite: id => setFavorites(old => old.includes(id) ? old.filter(i => i !== id) : [...old, id]),
    add: (id, size, quantity) => { setItems(old => addToCart(old, id, size, quantity)); setCartOpen(true); },
    update: (id, size, quantity) => setItems(old => old.map(i => i.productId === id && i.size === size ? { ...i, quantity: clampQuantity(quantity) } : i)),
    remove: (id, size) => setItems(old => old.filter(i => i.productId !== id || i.size !== size)),
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export function useStore() { const value = useContext(StoreContext); if (!value) throw new Error('StoreProvider ausente'); return value; }
