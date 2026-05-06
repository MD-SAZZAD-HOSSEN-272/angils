import { Card } from "@/components/ui/Card";

export default function TermsPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Terms</h1>
        <p className="text-sm text-muted-foreground">
          Starter terms and conditions page.
        </p>
      </div>

      <div className="mt-8">
        <Card className="p-6">
          <p className="text-sm leading-7 text-muted-foreground">
            This is a demo template. Replace these terms with your business
            terms, shipping and return policy, and any legal requirements for
            your region.
          </p>
        </Card>
      </div>
    </div>
  );
}

