"use client";

import Link from "next/link";
import { useCart } from "@/components/store/CartProvider";
import { cn } from "@/lib/cn";

function CartIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={cn("h-5 w-5", className)}
      aria-hidden="true"
    >
      <path d="M6 6h15l-1.5 9h-12z" />
      <path d="M6 6l-2 0" />
      <path d="M9 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
      <path d="M18 22a1 1 0 1 0 0-2 1 1 0 0 0 0 2z" />
    </svg>
  );
}

export function CartButton() {
  const { totalItems } = useCart();
  return (
    <Link
      href="/cart"
      className="relative inline-flex h-10 items-center justify-center rounded-full border bg-background px-3 text-sm font-medium transition-colors hover:bg-muted"
    >
      <CartIcon />
      <span className="ml-2 hidden sm:inline">Cart</span>
      {totalItems > 0 ? (
        <span className="ml-2 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-primary px-2 text-xs font-semibold text-primary-foreground">
          {totalItems}
        </span>
      ) : null}
      <span className="sr-only">Cart</span>
    </Link>
  );
}

