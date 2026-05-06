import type React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        size === "sm" && "h-9 px-4",
        size === "md" && "h-10 px-5",
        size === "lg" && "h-12 px-6 text-base",
        variant === "primary" &&
          "border-transparent bg-primary text-primary-foreground hover:opacity-90",
        variant === "secondary" &&
          "border-border bg-background hover:bg-muted",
        variant === "ghost" && "border-transparent hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
};

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        size === "sm" && "h-9 px-4",
        size === "md" && "h-10 px-5",
        size === "lg" && "h-12 px-6 text-base",
        variant === "primary" &&
          "border-transparent bg-primary text-primary-foreground hover:opacity-90",
        variant === "secondary" &&
          "border-border bg-background hover:bg-muted",
        variant === "ghost" && "border-transparent hover:bg-muted",
        className,
      )}
      {...props}
    />
  );
}

