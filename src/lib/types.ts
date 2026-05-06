export type ProductCategory =
  | "skincare"
  | "makeup"
  | "fragrance"
  | "hair"
  | "tools";

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  category: ProductCategory;
  priceCents: number;
  compareAtPriceCents?: number;
  rating: number; // 0..5
  reviewCount: number;
  tags: string[];
  images: string[];
};

export type CartLine = {
  productId: string;
  quantity: number;
};

