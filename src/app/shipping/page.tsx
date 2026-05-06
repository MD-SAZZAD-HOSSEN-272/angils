import { Card } from "@/components/ui/Card";

export default function ShippingPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Shipping</h1>
        <p className="text-sm text-muted-foreground">
          Starter shipping policy page.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <div className="text-base font-semibold">Processing</div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Orders typically process within 24–48 hours (business days).
          </p>
        </Card>
        <Card className="p-6">
          <div className="text-base font-semibold">Delivery</div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Standard delivery is usually 2–4 business days after processing.
          </p>
        </Card>
      </div>
    </div>
  );
}

