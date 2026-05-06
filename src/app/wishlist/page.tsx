"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useWishlist } from "@/components/store/WishlistProvider";
import { ProductCard } from "@/components/store/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { PRODUCTS } from "@/lib/products";

export default function WishlistPage() {
  const wishlist = useWishlist();

  const saved = useMemo(() => {
    const set = new Set(wishlist.ids);
    return PRODUCTS.filter((p) => set.has(p.id));
  }, [wishlist.ids]);

  return (
    <div className="container py-10">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Wishlist</h1>
          <p className="text-sm text-muted-foreground">
            Save products for later, then add to cart when you’re ready.
          </p>
        </div>
        {wishlist.ids.length > 0 ? (
          <button
            type="button"
            onClick={() => wishlist.clear()}
            className="text-sm text-muted-foreground hover:text-foreground"
          >
            Clear wishlist
          </button>
        ) : null}
      </div>

      {saved.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius)] border bg-muted p-10 text-center">
          <div className="text-lg font-semibold">No saved items</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Tap the heart icon on any product to save it here.
          </p>
          <ButtonLink className="mt-4" href="/shop">
            Browse products
          </ButtonLink>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {saved.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link className="text-sm font-medium hover:underline" href="/shop">
              Keep shopping
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

