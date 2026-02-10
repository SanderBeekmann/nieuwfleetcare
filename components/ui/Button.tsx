import Link from "next/link";
import { ReactNode } from "react";

const variantStyles = {
  primary:
    "rounded-lg bg-fcc-primary px-4 py-2 text-sm font-medium text-white transition hover:bg-fcc-primary-dark",
  outline:
    "rounded-lg border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 transition hover:border-fcc-primary hover:text-fcc-primary",
  secondary:
    "rounded-lg bg-neutral-100 px-4 py-2 text-sm font-medium text-neutral-700 transition hover:bg-neutral-200",
};

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "outline" | "secondary";
  className?: string;
} & (
  | { href: string; type?: never }
  | { href?: never; type?: "submit" | "button" }
);

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = variantStyles[variant];

  if ("href" in props && props.href) {
    return (
      <Link
        href={props.href}
        className={`${baseStyles} ${className}`.trim()}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={`${baseStyles} ${className}`.trim()}
    >
      {children}
    </button>
  );
}
