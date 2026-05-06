"use client";

import { useMemo, useState } from "react";
import { useCart } from "@/components/store/CartProvider";
import { Button } from "@/components/ui/Button";

export function AddToCartPanel({ productId }: { productId: string }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  const safeQty = useMemo(() => Math.max(1, Math.min(99, Math.floor(qty))), [qty]);

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-2">
        <button
          type="button"
          className="h-8 w-8 rounded-full hover:bg-muted"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
        >
          −
        </button>
        <input
          className="w-12 bg-transparent text-center text-sm outline-none"
          inputMode="numeric"
          value={safeQty}
          onChange={(e) => setQty(Number(e.target.value))}
          aria-label="Quantity"
        />
        <button
          type="button"
          className="h-8 w-8 rounded-full hover:bg-muted"
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <Button
        className="flex-1"
        size="lg"
        onClick={() => add(productId, safeQty)}
        type="button"
      >
        Add to cart
      </Button>
    </div>
  );
}

