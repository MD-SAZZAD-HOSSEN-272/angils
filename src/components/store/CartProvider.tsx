"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine } from "@/lib/types";
import { canUseDOM, safeJsonParse } from "@/lib/storage";

type CartState = {
  lines: CartLine[];
};

type CartContextValue = {
  lines: CartLine[];
  add: (productId: string, quantity?: number) => void;
  remove: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  clear: () => void;
  totalItems: number;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "angils.cart.v1";

function normalize(lines: CartLine[]): CartLine[] {
  const map = new Map<string, number>();
  for (const line of lines) {
    if (!line.productId) continue;
    const q = Math.max(0, Math.floor(line.quantity ?? 0));
    if (q <= 0) continue;
    map.set(line.productId, (map.get(line.productId) ?? 0) + q);
  }
  return Array.from(map.entries()).map(([productId, quantity]) => ({
    productId,
    quantity,
  }));
}

function readStorage(): CartState {
  if (!canUseDOM()) return { lines: [] };
  const parsed = safeJsonParse<CartState>(window.localStorage.getItem(STORAGE_KEY));
  if (!parsed?.lines) return { lines: [] };
  return { lines: normalize(parsed.lines) };
}

function writeStorage(state: CartState) {
  if (!canUseDOM()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<CartState>(() => readStorage());

  useEffect(() => {
    writeStorage(state);
  }, [state]);

  const value = useMemo<CartContextValue>(() => {
    const totalItems = state.lines.reduce((sum, l) => sum + l.quantity, 0);

    return {
      lines: state.lines,
      totalItems,
      add(productId, quantity = 1) {
        const q = Math.max(1, Math.floor(quantity));
        setState((prev) => {
          const next = normalize([
            ...prev.lines,
            { productId, quantity: q },
          ]);
          return { lines: next };
        });
      },
      remove(productId) {
        setState((prev) => ({
          lines: prev.lines.filter((l) => l.productId !== productId),
        }));
      },
      setQuantity(productId, quantity) {
        const q = Math.max(0, Math.floor(quantity));
        setState((prev) => {
          if (q === 0) {
            return { lines: prev.lines.filter((l) => l.productId !== productId) };
          }
          const next = prev.lines.map((l) =>
            l.productId === productId ? { ...l, quantity: q } : l,
          );
          return { lines: normalize(next) };
        });
      },
      clear() {
        setState({ lines: [] });
      },
    };
  }, [state.lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

