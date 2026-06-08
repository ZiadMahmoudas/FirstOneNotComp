import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type CartItem = {
  productId: string;
  quantity: number;
};

type StoreContextValue = {
  cartItems: CartItem[];
  favorites: string[];

  cartCount: number;

  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  decreaseCartItem: (productId: string) => void;
  clearCart: () => void;

  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  const cartCount = useMemo(() => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  }, [cartItems]);

  function addToCart(productId: string) {
    setCartItems((current) => {
      const exists = current.find((item) => item.productId === productId);

      if (exists) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { productId, quantity: 1 }];
    });
  }

  function decreaseCartItem(productId: string) {
    setCartItems((current) =>
      current
        .map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(productId: string) {
    setCartItems((current) =>
      current.filter((item) => item.productId !== productId)
    );
  }

  function clearCart() {
    setCartItems([]);
  }

  function toggleFavorite(productId: string) {
    setFavorites((current) =>
      current.includes(productId)
        ? current.filter((id) => id !== productId)
        : [...current, productId]
    );
  }

  function isFavorite(productId: string) {
    return favorites.includes(productId);
  }

  return (
    <StoreContext.Provider
      value={{
        cartItems,
        favorites,
        cartCount,
        addToCart,
        removeFromCart,
        decreaseCartItem,
        clearCart,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const context = useContext(StoreContext);

  if (!context) {
    throw new Error("useStore must be used inside StoreProvider");
  }

  return context;
}