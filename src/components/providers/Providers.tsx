"use client";

import type React from "react";
import { CartProvider } from "@/components/store/CartProvider";
import { WishlistProvider } from "@/components/store/WishlistProvider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <WishlistProvider>
      <CartProvider>{children}</CartProvider>
    </WishlistProvider>
  );
}

