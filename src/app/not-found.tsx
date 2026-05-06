import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container py-20">
      <div className="mx-auto max-w-xl rounded-[var(--radius)] border bg-muted p-10 text-center">
        <div className="text-3xl font-semibold tracking-tight">Page not found</div>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you’re looking for doesn’t exist, or it moved.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/shop" variant="secondary">
            Shop products
          </ButtonLink>
        </div>
        <div className="mt-6 text-xs text-muted-foreground">
          Need help? Visit{" "}
          <Link className="font-medium hover:underline" href="/about">
            About Angils
          </Link>
          .
        </div>
      </div>
    </div>
  );
}

