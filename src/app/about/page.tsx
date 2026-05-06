import { Card } from "@/components/ui/Card";

export default function AboutPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">About Angils</h1>
        <p className="text-sm text-muted-foreground">
          A modern cosmetics storefront built with Next.js and Tailwind CSS.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <div className="text-base font-semibold">Brand story</div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Angils is a demo brand focused on a premium shopping experience: fast
            pages, clean design, and a secure checkout flow ready for SSL payment
            integration.
          </p>
        </Card>
        <Card className="p-6">
          <div className="text-base font-semibold">What’s included</div>
          <ul className="mt-2 list-disc pl-5 text-sm leading-7 text-muted-foreground">
            <li>Shop with search, category filters, and sorting</li>
            <li>Product pages with cart + wishlist</li>
            <li>Cart page with quantity controls and totals</li>
            <li>Checkout flow with a payment integration hook</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

