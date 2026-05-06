import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export default function AccountPage() {
  return (
    <div className="container py-10">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Account</h1>
        <p className="text-sm text-muted-foreground">
          This is a starter account page. Hook it up to your auth provider
          (NextAuth, Clerk, Supabase, etc.) when you’re ready.
        </p>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Card className="p-5 lg:col-span-2">
          <div className="text-base font-semibold">Sign in</div>
          <p className="mt-1 text-sm text-muted-foreground">
            Add real authentication + orders here.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/signin">Go to sign in</ButtonLink>
            <ButtonLink href="/shop" variant="secondary">
              Shop now
            </ButtonLink>
          </div>
        </Card>

        <Card className="p-5">
          <div className="text-base font-semibold">Quick links</div>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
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
            <li>
              <Link className="hover:text-foreground" href="/privacy">
                Privacy
              </Link>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  );
}

