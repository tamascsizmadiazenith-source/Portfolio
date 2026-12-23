"use client";

import { createContext, useContext, useMemo } from "react";
import { useShopifyCart, CartState, type ShopifyCartItem } from "@/hooks/use-shopify-cart";

type CartContextValue = CartState & {
  addItem: (item: ShopifyCartItem) => void;
  removeItem: (id: string) => void;
  updateItemQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cart = useShopifyCart();

  const value = useMemo(
    () => ({
      ...cart,
      addItem: cart.addItem,
      removeItem: cart.removeItem,
    }),
    [cart]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
