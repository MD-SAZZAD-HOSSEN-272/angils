import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { ButtonLink } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function Home() {
  const featured = PRODUCTS.slice(0, 4);
  return (
    <div>
      <section className="border-b">
        <div className="container py-14 md:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge>New arrivals</Badge>
                <Badge>Fast shipping</Badge>
                <Badge>Secure checkout</Badge>
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
                Cosmetics that look luxe — and feel effortless.
              </h1>
              <p className="max-w-prose text-base leading-7 text-muted-foreground">
                Welcome to <span className="font-medium text-foreground">Angils</span>.
                Shop skincare, makeup, fragrance, and tools with a premium, modern
                shopping experience.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/shop" size="lg">
                  Shop now
                </ButtonLink>
                <ButtonLink href="/shop?c=skincare" size="lg" variant="secondary">
                  Skincare picks
                </ButtonLink>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4 text-sm">
                <div className="rounded-[var(--radius)] border bg-background p-4">
                  <div className="font-semibold">2–4 days</div>
                  <div className="text-muted-foreground">Delivery</div>
                </div>
                <div className="rounded-[var(--radius)] border bg-background p-4">
                  <div className="font-semibold">30-day</div>
                  <div className="text-muted-foreground">Returns</div>
                </div>
                <div className="rounded-[var(--radius)] border bg-background p-4">
                  <div className="font-semibold">SSL</div>
                  <div className="text-muted-foreground">Checkout</div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[var(--radius)] border bg-muted">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.25),transparent_45%),radial-gradient(circle_at_70%_70%,hsl(var(--primary)/0.18),transparent_45%)]" />
              <div className="relative p-8 md:p-10">
                <div className="grid gap-4 sm:grid-cols-2">
                  {featured.map((p) => (
                    <div key={p.id} className="rounded-[var(--radius)] bg-background">
                      <ProductCard product={p} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12 md:py-16">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight">
              Featured essentials
            </h2>
            <p className="text-sm text-muted-foreground">
              Best sellers across skincare, makeup, fragrance, and tools.
            </p>
          </div>
          <Link className="text-sm font-medium hover:underline" href="/shop">
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
