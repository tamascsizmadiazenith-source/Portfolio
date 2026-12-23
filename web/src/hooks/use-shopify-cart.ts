"use client";

import { useMemo, useSyncExternalStore } from "react";
import type { CropSettings } from "@/lib/crop";
import { getUnitPrice } from "@/lib/print-pricing";

type CartItem = {
  id: string;
  title: string;
  artworkId: string;
  category: string;
  media: string;
  size: string;
  quantity: number;
  price: number;
  crop: CropSettings;
};

export type ShopifyCartItem = CartItem;

export type CartState = {
  items: CartItem[];
  total: number;
};

const STORAGE_KEY = "cart";
const EMPTY: CartItem[] = [];
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;

// Stored carts can be old or edited, so unknown options are dropped and prices are looked up again.
function readStoredCart(): CartItem[] {
  try {
    const stored: unknown = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(stored)) return EMPTY;

    return (stored as CartItem[]).flatMap((item) => {
      const price = getUnitPrice(item?.media, item?.size);
      const valid = price !== undefined && item.crop && Number.isInteger(item.quantity) && item.quantity > 0;
      return valid ? [{ ...item, price }] : [];
    });
  } catch {
    return EMPTY;
  }
}

function getSnapshot() {
  cache ??= readStoredCart();
  return cache;
}

function setItems(update: (current: CartItem[]) => CartItem[]) {
  cache = update(getSnapshot());
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch {
    // Storage can be blocked; the cart then lasts only until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Keeps several open tabs in step.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    cache = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function addItem(item: CartItem) {
  setItems((current) => {
    const existing = current.find((entry) => entry.id === item.id);
    if (existing) {
      return current.map((entry) =>
        entry.id === item.id ? { ...entry, quantity: entry.quantity + item.quantity } : entry
      );
    }
    return [...current, item];
  });
}

function removeItem(itemId: string) {
  setItems((current) => current.filter((entry) => entry.id !== itemId));
}

function updateItemQuantity(itemId: string, quantity: number) {
  setItems((current) => {
    if (quantity <= 0) {
      return current.filter((entry) => entry.id !== itemId);
    }
    return current.map((entry) => (entry.id === itemId ? { ...entry, quantity } : entry));
  });
}

function clearCart() {
  setItems(() => EMPTY);
}

export function useShopifyCart() {
  const items = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * item.price, 0),
    [items]
  );

  return {
    items,
    total,
    addItem,
    removeItem,
    updateItemQuantity,
    clearCart,
  };
}
