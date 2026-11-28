import { LogoMark } from "@dropx/components/ui/logo";
import { cn } from "@dropx/lib/utils";
import Link from "@dropx/components/layout/template-link";

export function AuthBrand({ className }: { className?: string }) {
  return (
    <Link
      href="/dashboard"
      aria-label="DropX Admin dashboard"
      className={cn("inline-flex", className)}
    >
      <LogoMark />
    </Link>
  );
}
