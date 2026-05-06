import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="container py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="text-sm font-semibold tracking-tight">Angils</div>
            <p className="text-sm text-muted-foreground">
              Premium cosmetics, thoughtfully curated. Built with Next.js and
              Tailwind.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2 md:grid-cols-3">
            <div className="space-y-2">
              <div className="text-sm font-semibold">Shop</div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  <Link className="hover:text-foreground" href="/shop">
                    All products
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/shop?c=skincare">
                    Skincare
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/shop?c=makeup">
                    Makeup
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-semibold">Company</div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  <Link className="hover:text-foreground" href="/about">
                    About
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/shipping">
                    Shipping
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/returns">
                    Returns
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <div className="text-sm font-semibold">Legal</div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>
                  <Link className="hover:text-foreground" href="/privacy">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-foreground" href="/terms">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t pt-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between">
          <div>© {new Date().getFullYear()} Angils. All rights reserved.</div>
          <div>Secure checkout • Fast shipping • Easy returns</div>
        </div>
      </div>
    </footer>
  );
}

