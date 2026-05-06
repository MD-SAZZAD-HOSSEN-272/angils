import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCartPanel } from "@/components/store/AddToCartPanel";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PRODUCTS, getProductBySlug } from "@/lib/products";
import { formatMoney } from "@/lib/money";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  return (
    <div className="container py-10">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Link className="hover:text-foreground" href="/shop">
          Shop
        </Link>
        <span>/</span>
        <Link className="hover:text-foreground" href={`/shop?c=${product.category}`}>
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground">{product.name}</span>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] border bg-muted">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge>{product.category.toUpperCase()}</Badge>
              <Badge>{product.rating.toFixed(1)} ★</Badge>
              <Badge>{product.reviewCount.toLocaleString()} reviews</Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
              {product.name}
            </h1>
            <p className="text-base leading-7 text-muted-foreground">
              {product.description}
            </p>
          </div>

          <div className="rounded-[var(--radius)] border bg-background p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="text-2xl font-semibold">
                  {formatMoney(product.priceCents)}
                </div>
                {product.compareAtPriceCents ? (
                  <div className="text-sm text-muted-foreground line-through">
                    {formatMoney(product.compareAtPriceCents)}
                  </div>
                ) : null}
              </div>
              <div className="text-right text-sm text-muted-foreground">
                <div>Secure checkout (SSL)</div>
                <div>Ships in 24–48h</div>
              </div>
            </div>

            <div className="mt-5">
              <AddToCartPanel productId={product.id} />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {product.tags.map((t) => (
                <Badge key={t}>{t}</Badge>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[var(--radius)] border bg-muted p-4">
              <div className="text-sm font-semibold">Clean feel</div>
              <div className="mt-1 text-sm text-muted-foreground">
                Lightweight textures designed for daily use.
              </div>
            </div>
            <div className="rounded-[var(--radius)] border bg-muted p-4">
              <div className="text-sm font-semibold">Easy returns</div>
              <div className="mt-1 text-sm text-muted-foreground">
                30-day returns on unopened products.
              </div>
            </div>
            <div className="rounded-[var(--radius)] border bg-muted p-4">
              <div className="text-sm font-semibold">Support</div>
              <div className="mt-1 text-sm text-muted-foreground">
                We’re here 7 days a week.
              </div>
            </div>
          </div>

          <ButtonLink href="/cart" variant="secondary">
            Go to cart
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

