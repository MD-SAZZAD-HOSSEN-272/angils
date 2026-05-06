import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/lib/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: "/", lastModified: now },
    { url: "/shop", lastModified: now },
    { url: "/cart", lastModified: now },
    { url: "/checkout", lastModified: now },
    { url: "/wishlist", lastModified: now },
    { url: "/about", lastModified: now },
    { url: "/shipping", lastModified: now },
    { url: "/returns", lastModified: now },
    { url: "/privacy", lastModified: now },
    { url: "/terms", lastModified: now },
  ];

  const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((p) => ({
    url: `/product/${p.slug}`,
    lastModified: now,
  }));

  return [...staticRoutes, ...productRoutes];
}

