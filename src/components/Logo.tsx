import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => (
  <span role="img" aria-label="SCAFME" className={cn("inline-flex items-center gap-2 text-foreground", className)}>
    <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="currentColor" />
      <path d="M18.5 5 9 18h6l-1.5 9L23 14h-6l1.5-9z" fill="hsl(var(--accent))" />
    </svg>
    <span className="text-xl font-semibold tracking-tight leading-none" aria-hidden="true">SCAFME</span>
  </span>
);

export default Logo;
