import { site } from "@/lib/site";
import { LinkArrow } from "@/registry/ui/link";

/** shadcn/ui's own mark, two strokes. */
export function ShadcnMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" fill="none" stroke="currentColor" strokeWidth="32" strokeLinecap="round" aria-hidden="true" className={className}>
      <line x1="208" y1="128" x2="128" y2="208" />
      <line x1="192" y1="40" x2="40" y2="192" />
    </svg>
  );
}

/** A pill over the hero that opens FiltersUI's entry in the shadcn registry directory. */
export function ShadcnBadge() {
  return (
    <a
      href={site.shadcnDirectoryUrl}
      target="_blank"
      rel="noopener"
      className="group/link relative inline-flex h-8 items-center gap-2 rounded-full bg-surface-3 ps-3 pe-2 text-[13px] font-medium leading-5 text-mute outline-none transition-[color,scale] duration-200 ease-smooth hover:text-text active:scale-[0.97] active:duration-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-accent-soft motion-reduce:transition-none pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.5"
    >
      <ShadcnMark className="size-3.5 shrink-0 text-text" />
      Listed in the shadcn directory
      <span className="sr-only"> (opens in a new tab)</span>
      <LinkArrow className="-ms-0.5" />
    </a>
  );
}
