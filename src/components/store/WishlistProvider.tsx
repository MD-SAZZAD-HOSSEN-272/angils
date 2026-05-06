"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { canUseDOM, safeJsonParse } from "@/lib/storage";

type WishlistState = {
  ids: string[];
};

type WishlistContextValue = {
  ids: string[];
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  clear: () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

const STORAGE_KEY = "angils.wishlist.v1";

function normalize(ids: string[]) {
  return Array.from(new Set(ids.filter(Boolean)));
}

function readStorage(): WishlistState {
  if (!canUseDOM()) return { ids: [] };
  const parsed = safeJsonParse<WishlistState>(
    window.localStorage.getItem(STORAGE_KEY),
  );
  if (!parsed?.ids) return { ids: [] };
  return { ids: normalize(parsed.ids) };
}

function writeStorage(state: WishlistState) {
  if (!canUseDOM()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<WishlistState>(() => readStorage());

  useEffect(() => {
    writeStorage(state);
  }, [state]);

  const value = useMemo<WishlistContextValue>(() => {
    return {
      ids: state.ids,
      toggle(productId) {
        setState((prev) => {
          const has = prev.ids.includes(productId);
          const next = has
            ? prev.ids.filter((id) => id !== productId)
            : [...prev.ids, productId];
          return { ids: normalize(next) };
        });
      },
      has(productId) {
        return state.ids.includes(productId);
      },
      clear() {
        setState({ ids: [] });
      },
    };
  }, [state.ids]);

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}

