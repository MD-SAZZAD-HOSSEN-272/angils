import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export default function SignInPage() {
  return (
    <div className="container py-16">
      <div className="mx-auto max-w-lg">
        <Card className="p-6">
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="text-sm text-muted-foreground">
              Placeholder sign-in screen. Connect a real auth provider for
              accounts, saved addresses, and order history.
            </p>
          </div>

          <div className="mt-6 grid gap-3">
            <input
              className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="Email"
              type="email"
            />
            <input
              className="h-11 rounded-[var(--radius)] border bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-ring"
              placeholder="Password"
              type="password"
            />
            <ButtonLink href="/account">Continue</ButtonLink>
            <ButtonLink href="/" variant="secondary">
              Back home
            </ButtonLink>
          </div>
        </Card>
      </div>
    </div>
  );
}

