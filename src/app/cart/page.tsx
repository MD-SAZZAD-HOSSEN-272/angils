"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo } from "react";
import { useCart } from "@/components/store/CartProvider";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getProductById } from "@/lib/products";
import { formatMoney } from "@/lib/money";

export default function CartPage() {
  const cart = useCart();

  const items = useMemo(() => {
    return cart.lines
      .map((l) => {
        const p = getProductById(l.productId);
        if (!p) return null;
        return {
          line: l,
          product: p,
          lineTotalCents: p.priceCents * l.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart.lines]);

  const subtotalCents = items.reduce((sum, it) => sum + it.lineTotalCents, 0);

  return (
    <div className="container py-10">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Your cart</h1>
          <p className="text-sm text-muted-foreground">
            Review items, update quantity, then checkout securely.
          </p>
        </div>
        {cart.totalItems > 0 ? (
          <Button variant="ghost" onClick={() => cart.clear()}>
            Clear cart
          </Button>
        ) : null}
      </div>

      {items.length === 0 ? (
        <div className="mt-8 rounded-[var(--radius)] border bg-muted p-10 text-center">
          <div className="text-lg font-semibold">Your cart is empty</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Add something you love from the shop.
          </p>
          <ButtonLink className="mt-4" href="/shop">
            Continue shopping
          </ButtonLink>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {items.map((it) => (
              <Card key={it.product.id} className="p-4">
                <div className="flex gap-4">
                  <div className="relative h-24 w-24 overflow-hidden rounded-[var(--radius)] border bg-muted">
                    <Image
                      src={it.product.images[0]}
                      alt={it.product.name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/product/${it.product.slug}`}
                          className="line-clamp-1 text-sm font-semibold hover:underline"
                        >
                          {it.product.name}
                        </Link>
                        <div className="mt-1 text-xs text-muted-foreground">
                          {it.product.category.toUpperCase()}
                        </div>
                      </div>
                      <div className="text-right text-sm font-semibold">
                        {formatMoney(it.lineTotalCents)}
                      </div>
                    </div>

                    <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 rounded-full border bg-background px-3 py-2">
                        <button
                          type="button"
                          className="h-8 w-8 rounded-full hover:bg-muted"
                          onClick={() =>
                            cart.setQuantity(it.line.productId, it.line.quantity - 1)
                          }
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <input
                          className="w-12 bg-transparent text-center text-sm outline-none"
                          inputMode="numeric"
                          value={it.line.quantity}
                          onChange={(e) =>
                            cart.setQuantity(
                              it.line.productId,
                              Number(e.target.value),
                            )
                          }
                          aria-label="Quantity"
                        />
                        <button
                          type="button"
                          className="h-8 w-8 rounded-full hover:bg-muted"
                          onClick={() =>
                            cart.setQuantity(it.line.productId, it.line.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="text-sm text-muted-foreground hover:text-foreground"
                        onClick={() => cart.remove(it.line.productId)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="h-fit p-5">
            <div className="space-y-4">
              <div className="text-base font-semibold tracking-tight">
                Order summary
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatMoney(subtotalCents)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <span className="font-semibold">Total</span>
                  <span className="text-base font-semibold">
                    {formatMoney(subtotalCents)}
                  </span>
                </div>
              </div>
              <ButtonLink href="/checkout" size="lg">
                Checkout (SSL)
              </ButtonLink>
              <Link
                href="/shop"
                className="block text-center text-sm text-muted-foreground hover:text-foreground"
              >
                Continue shopping
              </Link>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

