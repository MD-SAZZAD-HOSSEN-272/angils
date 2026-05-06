"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/types";
import { formatMoney } from "@/lib/money";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useCart } from "@/components/store/CartProvider";
import { useWishlist } from "@/components/store/WishlistProvider";
import { cn } from "@/lib/cn";

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", filled ? "fill-current" : "fill-none")}
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path
        d="M12 21s-7-4.6-9.2-8.7C.8 8.3 3.1 5.5 6.3 5.5c1.7 0 3.3.8 4.4 2 1.1-1.2 2.7-2 4.4-2 3.2 0 5.5 2.8 3.5 6.8C19 16.4 12 21 12 21z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const wishlist = useWishlist();
  const saved = wishlist.has(product.id);

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-square bg-muted">
        <Link href={`/product/${product.slug}`} className="block">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
            priority={false}
          />
        </Link>
        <button
          type="button"
          onClick={() => wishlist.toggle(product.id)}
          className={cn(
            "absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border bg-background/90 backdrop-blur transition-colors hover:bg-background",
            saved && "text-primary",
          )}
          aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
        >
          <HeartIcon filled={saved} />
        </button>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              href={`/product/${product.slug}`}
              className="line-clamp-1 text-sm font-semibold tracking-tight hover:underline"
            >
              {product.name}
            </Link>
            <div className="mt-1 text-xs text-muted-foreground">
              {product.category.toUpperCase()} • {product.rating.toFixed(1)} ★ (
              {product.reviewCount.toLocaleString()})
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-semibold">
              {formatMoney(product.priceCents)}
            </div>
            {product.compareAtPriceCents ? (
              <div className="text-xs text-muted-foreground line-through">
                {formatMoney(product.compareAtPriceCents)}
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {product.tags.slice(0, 2).map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </div>

        <div className="flex gap-2">
          <Button
            className="flex-1"
            onClick={() => add(product.id, 1)}
            type="button"
          >
            Add to cart
          </Button>
          <Button
            variant="secondary"
            onClick={() => wishlist.toggle(product.id)}
            type="button"
          >
            <HeartIcon filled={saved} />
          </Button>
        </div>
      </div>
    </Card>
  );
}

