import { Card } from "@/components/ui/Card";

export default function PrivacyPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Privacy</h1>
        <p className="text-sm text-muted-foreground">
          Starter privacy policy page.
        </p>
      </div>

      <div className="mt-8">
        <Card className="p-6">
          <p className="text-sm leading-7 text-muted-foreground">
            This demo site does not store personal information beyond what you
            provide in the checkout form. When you integrate a payment provider,
            your customer payment data should be handled by that provider via
            SSL and never stored directly on your server.
          </p>
        </Card>
      </div>
    </div>
  );
}

