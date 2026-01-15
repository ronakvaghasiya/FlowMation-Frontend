import { Link } from "wouter";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export function NavLink({ href, children, className }: NavLinkProps) {
  return (
    <Link href={href}>
      <span className={cn("cursor-pointer", className)}>{children}</span>
    </Link>
  );
}
