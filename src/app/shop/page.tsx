import Link from "next/link";
import { CATEGORIES, PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/store/ProductCard";
import { Badge } from "@/components/ui/Badge";

function toStr(v: string | string[] | undefined) {
  if (Array.isArray(v)) return v[0] ?? "";
  return v ?? "";
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const q = toStr(searchParams.q).trim().toLowerCase();
  const c = toStr(searchParams.c).trim().toLowerCase();
  const sort = toStr(searchParams.sort).trim().toLowerCase();

  const filtered = PRODUCTS.filter((p) => {
    if (c && p.category !== c) return false;
    if (!q) return true;
    const hay = `${p.name} ${p.description} ${p.tags.join(" ")}`.toLowerCase();
    return hay.includes(q);
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.priceCents - b.priceCents;
      case "price-desc":
        return b.priceCents - a.priceCents;
      case "rating":
        return b.rating - a.rating;
      default:
        return b.reviewCount - a.reviewCount; // popular
    }
  });

  return (
    <div className="container py-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">Shop</h1>
          <p className="text-sm text-muted-foreground">
            Search, filter, and add your favorites to cart.
          </p>
          <div className="flex flex-wrap gap-2 pt-2">
            {q ? <Badge>Search: “{q}”</Badge> : null}
            {c ? <Badge>Category: {c}</Badge> : null}
            <Badge>{sorted.length} items</Badge>
          </div>
        </div>

        <form action="/shop" className="grid gap-3 sm:grid-cols-3">
          <input
            name="q"
            defaultValue={q}
            placeholder="Search cosmetics…"
            className="h-10 rounded-full border bg-background px-4 text-sm outline-none ring-offset-background placeholder:text-muted-foreground focus:ring-2 focus:ring-ring"
          />
          <select
            name="c"
            defaultValue={c}
            className="h-10 rounded-full border bg-background px-4 text-sm outline-none ring-offset-background focus:ring-2 focus:ring-ring"
          >
            <option value="">All categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
          <select
            name="sort"
            defaultValue={sort}
            className="h-10 rounded-full border bg-background px-4 text-sm outline-none ring-offset-background focus:ring-2 focus:ring-ring"
          >
            <option value="">Popular</option>
            <option value="rating">Top rated</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
          <div className="sm:col-span-3 flex items-center justify-between">
            <Link
              href="/shop"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Clear filters
            </Link>
            <button
              type="submit"
              className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Apply
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {sorted.length === 0 ? (
        <div className="mt-12 rounded-[var(--radius)] border bg-muted p-10 text-center">
          <div className="text-lg font-semibold">No results</div>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search term, or clear filters.
          </p>
          <Link className="mt-4 inline-block text-sm font-medium hover:underline" href="/shop">
            View all products
          </Link>
        </div>
      ) : null}
    </div>
  );
}

