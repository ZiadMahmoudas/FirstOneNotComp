import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { products, type Product } from "./store-data";

type CartItem = { id: string; qty: number };
type Ctx = {
  cart: CartItem[];
  favorites: string[];
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  cartCount: number;
  cartTotal: number;
  cartProducts: { product: Product; qty: number }[];
};

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("marshal_cart") || "[]"));
      setFavorites(JSON.parse(localStorage.getItem("marshal_fav") || "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => { if (ready) localStorage.setItem("marshal_cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("marshal_fav", JSON.stringify(favorites)); }, [favorites, ready]);

  const addToCart = (id: string, qty = 1) =>
    setCart((c) => {
      const ex = c.find((i) => i.id === id);
      if (ex) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id, qty }];
    });
  const removeFromCart = (id: string) => setCart((c) => c.filter((i) => i.id !== id));
  const updateQty = (id: string, qty: number) =>
    setCart((c) => (qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i))));
  const clearCart = () => setCart([]);
  const toggleFavorite = (id: string) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const isFavorite = (id: string) => favorites.includes(id);

  const cartProducts = cart
    .map((i) => {
      const p = products.find((x) => x.id === i.id);
      return p ? { product: p, qty: i.qty } : null;
    })
    .filter(Boolean) as { product: Product; qty: number }[];
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cartProducts.reduce((s, x) => s + x.product.price * x.qty, 0);

  return (
    <StoreCtx.Provider value={{ cart, favorites, addToCart, removeFromCart, updateQty, clearCart, toggleFavorite, isFavorite, cartCount, cartTotal, cartProducts }}>
      {children}
    </StoreCtx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be inside StoreProvider");
  return ctx;
}
