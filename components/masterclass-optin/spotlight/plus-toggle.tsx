import { cn } from "@/lib/utils";

/**
 * Round "+" that turns into "−" when its parent is open.
 * Put `group` on the <details> (open state) or pass `open` for a button.
 */
export function PlusToggle({ open, className }: { open?: boolean; className?: string }) {
  return (
    <i
      aria-hidden
      className={cn(
        "relative block size-11 flex-none rounded-full bg-[var(--sp-ink)]",
        "before:absolute before:left-3.5 before:top-[21px] before:h-0.5 before:w-4 before:bg-white before:content-['']",
        "after:absolute after:left-3.5 after:top-[21px] after:h-0.5 after:w-4 after:bg-white after:transition-transform after:duration-200 after:content-['']",
        open ? "after:rotate-0" : "after:rotate-90 group-open:after:rotate-0",
        className,
      )}
    />
  );
}
