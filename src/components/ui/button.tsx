import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function Button({
  href,
  children,
  secondary = false,
  light = false,
  external = false,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  secondary?: boolean;
  light?: boolean;
  external?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`button ${secondary ? "button-secondary" : ""} ${light ? "button-light" : ""} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      <ArrowUpRight size={17} aria-hidden="true" />
    </Link>
  );
}
