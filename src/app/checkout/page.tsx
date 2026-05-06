"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/store/CartProvider";
import { Card } from "@/components/ui/Card";
import { Button, ButtonLink } from "@/components/ui/Button";
import { getProductById } from "@/lib/products";
import { formatMoney } from "@/lib/money";

type CheckoutStatus =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "error"; message: string }
  | { type: "success" };

export default function CheckoutPage() {
  const cart = useCart();
  const [status, setStatus] = useState<CheckoutStatus>({ type: "idle" });

  const items = useMemo(() => {
    return cart.lines
      .map((l) => {
        const p = getProductById(l.productId);
        if (!p) return null;
        return { ...l, product: p, lineTotalCents: p.priceCents * l.quantity };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart.lines]);

  const subtotalCents = items.reduce((sum, it) => sum + it.lineTotalCents, 0);

  async function onSubmit(formData: FormData) {
    if (cart.totalItems === 0) return;
    setStatus({ type: "submitting" });
    try {
      const payload = {
        email: String(formData.get("email") ?? ""),
        name: String(formData.get("name") ?? ""),
        address1: String(formData.get("address1") ?? ""),
        city: String(formData.get("city") ?? ""),
        country: String(formData.get("country") ?? ""),
        lines: cart.lines,
      };

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) {
        setStatus({
          type: "error",
          message:
            json.message ??
            "Checkout is not configured yet. Please connect your payment provider.",
        });
        return;
      }

      cart.clear();
      setStatus({ type: "success" });
    } catch {
      setStatus({
        type: "error",
        message: "Something went wrong. Please try again.",
      });
    }
  }

  if (status.type === "success") {
    return (
      <div className="container py-16">
        <div className="mx-auto max-w-xl rounded-[var(--radius)] border bg-muted p-10 text-center">
          <div className="text-2xl font-semibold tracking-tight">
            Order placed
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            This is a demo success screen. When you connect SSL payments, you’ll
            redirect to the provider and land here after payment.
          </p>
          <ButtonLink className="mt-6" href="/shop">
            Continue shopping
          </ButtonLink>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
          <p className="text-sm text-muted-foreground">
            Enter delivery details, then pay securely via your SSL provider.
          </p>
        </div>
        <Link className="text-sm text-muted-foreground hover:text-foreground" href="/cart">
          Back to cart
        </Link>
      </div>

      {cart.totalItems === 0 ? (
        <div className="mt-8 rounded-[var(--radius)] border bg-muted p-10 text-center">
          <div className="text-lg font-semibold">Your cart is empty</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Add items before checking out.
          </p>
          <ButtonLink className="mt-4" href="/shop">
            Shop products
          </ButtonLink>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <Card className="p-5 lg:col-span-2">
            <form
              action={async (fd) => onSubmit(fd)}
              className="space-y-6"
            >
              <div className="space-y-3">
                <div className="text-base font-semibold">Contact</div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <input
                    required
                    name="name"
                    placeholder="Full name"
                    className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-base font-semibold">Delivery</div>
                <div className="grid gap-3">
                  <input
                    required
                    name="address1"
                    placeholder="Address"
                    className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                  <div className="grid gap-3 sm:grid-cols-2">
                    <input
                      required
                      name="city"
                      placeholder="City"
                      className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                    <input
                      required
                      name="country"
                      placeholder="Country"
                      className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                </div>
              </div>

              {status.type === "error" ? (
                <div className="rounded-[var(--radius)] border bg-muted p-4 text-sm">
                  <div className="font-semibold">Payment not connected</div>
                  <div className="mt-1 text-muted-foreground">
                    {status.message}
                  </div>
                  <div className="mt-2 text-muted-foreground">
                    Next step: implement `src/app/api/checkout/route.ts` to create
                    a checkout session with your SSL payment gateway.
                  </div>
                </div>
              ) : null}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <Link
                  href="/shop"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Continue shopping
                </Link>
                <Button
                  size="lg"
                  type="submit"
                  disabled={status.type === "submitting"}
                >
                  {status.type === "submitting" ? "Processing…" : "Pay securely (SSL)"}
                </Button>
              </div>
            </form>
          </Card>

          <Card className="h-fit p-5">
            <div className="space-y-4">
              <div className="text-base font-semibold tracking-tight">
                Order summary
              </div>
              <div className="space-y-3">
                {items.map((it) => (
                  <div
                    key={it.product.id}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="min-w-0">
                      <div className="line-clamp-1 font-medium">
                        {it.product.name}
                      </div>
                      <div className="text-muted-foreground">Qty {it.quantity}</div>
                    </div>
                    <div className="font-medium">{formatMoney(it.lineTotalCents)}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 border-t pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-medium">{formatMoney(subtotalCents)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-medium">Calculated</span>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="font-semibold">Total</span>
                  <span className="text-base font-semibold">
                    {formatMoney(subtotalCents)}
                  </span>
                </div>
              </div>
              <ButtonLink href="/cart" variant="secondary">
                Edit cart
              </ButtonLink>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

