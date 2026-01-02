import { cn } from "@/lib/utils";

interface TechBadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function TechBadge({ children, className }: TechBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium",
        "bg-primary/10 text-primary",
        "transition-colors hover:bg-primary/20",
        className
      )}
    >
      {children}
    </span>
  );
}
