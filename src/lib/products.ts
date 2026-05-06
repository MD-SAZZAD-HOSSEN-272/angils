import type { Product, ProductCategory } from "@/lib/types";

export const CATEGORIES: Array<{ id: ProductCategory; label: string }> = [
  { id: "skincare", label: "Skincare" },
  { id: "makeup", label: "Makeup" },
  { id: "fragrance", label: "Fragrance" },
  { id: "hair", label: "Hair" },
  { id: "tools", label: "Tools" },
];

export const PRODUCTS: Product[] = [
  {
    id: "p_serum_aurora",
    slug: "aurora-vitamin-c-serum",
    name: "Aurora Vitamin C Serum",
    description:
      "A brightening daily serum with vitamin C + niacinamide for a glass-skin glow.",
    category: "skincare",
    priceCents: 3899,
    compareAtPriceCents: 4599,
    rating: 4.7,
    reviewCount: 1234,
    tags: ["brightening", "daily", "niacinamide"],
    images: ["/products/aurora.svg"],
  },
  {
    id: "p_cleanser_cloud",
    slug: "cloud-milk-cleanser",
    name: "Cloud Milk Cleanser",
    description:
      "A gentle, non-stripping cleanser that melts makeup and leaves skin soft.",
    category: "skincare",
    priceCents: 2499,
    rating: 4.6,
    reviewCount: 842,
    tags: ["gentle", "barrier", "makeup-removal"],
    images: ["/products/cloud.svg"],
  },
  {
    id: "p_lip_velvet",
    slug: "velvet-matte-lip-color",
    name: "Velvet Matte Lip Color",
    description:
      "A comfortable matte lipstick with rich pigment and a blurred finish.",
    category: "makeup",
    priceCents: 1999,
    rating: 4.5,
    reviewCount: 1560,
    tags: ["matte", "long-wear", "pigmented"],
    images: ["/products/velvet.svg"],
  },
  {
    id: "p_blush_peony",
    slug: "peony-cream-blush",
    name: "Peony Cream Blush",
    description:
      "A buildable cream blush for a fresh, naturally flushed look in seconds.",
    category: "makeup",
    priceCents: 2199,
    rating: 4.4,
    reviewCount: 640,
    tags: ["cream", "buildable", "glowy"],
    images: ["/products/peony.svg"],
  },
  {
    id: "p_mist_noir",
    slug: "noir-eau-de-parfum",
    name: "Noir Eau de Parfum",
    description:
      "Warm amber and soft musk with a modern floral heart. Made to linger.",
    category: "fragrance",
    priceCents: 6999,
    rating: 4.8,
    reviewCount: 312,
    tags: ["amber", "musk", "signature"],
    images: ["/products/noir.svg"],
  },
  {
    id: "p_hair_silk",
    slug: "silk-repair-hair-oil",
    name: "Silk Repair Hair Oil",
    description:
      "Lightweight shine + heat protection. Smooths flyaways without heaviness.",
    category: "hair",
    priceCents: 2899,
    rating: 4.6,
    reviewCount: 418,
    tags: ["shine", "heat-protect", "smooth"],
    images: ["/products/silk.svg"],
  },
  {
    id: "p_tool_sponge",
    slug: "soft-blend-beauty-sponge",
    name: "SoftBlend Beauty Sponge",
    description:
      "A plush sponge for seamless foundation and cream products—streak-free.",
    category: "tools",
    priceCents: 1299,
    rating: 4.3,
    reviewCount: 970,
    tags: ["tools", "foundation", "seamless"],
    images: ["/products/sponge.svg"],
  },
  {
    id: "p_tool_brush",
    slug: "precision-face-brush",
    name: "Precision Face Brush",
    description:
      "Dense yet soft bristles for controlled application and an airbrushed finish.",
    category: "tools",
    priceCents: 1799,
    rating: 4.4,
    reviewCount: 520,
    tags: ["tools", "airbrushed", "dense"],
    images: ["/products/brush.svg"],
  },
];

export function getProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug) ?? null;
}

export function getProductById(id: string) {
  return PRODUCTS.find((p) => p.id === id) ?? null;
}

