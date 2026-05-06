import { Card } from "@/components/ui/Card";

export default function ReturnsPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Returns</h1>
        <p className="text-sm text-muted-foreground">
          Starter returns policy page.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card className="p-6">
          <div className="text-base font-semibold">30-day window</div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            Returns are accepted within 30 days of delivery for eligible items.
          </p>
        </Card>
        <Card className="p-6">
          <div className="text-base font-semibold">Eligibility</div>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">
            For hygiene reasons, cosmetics must be unopened and unused to be
            eligible for return.
          </p>
        </Card>
      </div>
    </div>
  );
}

