import Link from "next/link";
import { HeaderFrame } from "@/components/header-frame";
import { Logo } from "@/components/logo";
import { ThemeSwitch } from "@/components/theme-switch";
import { site } from "@/lib/site";
import { version } from "@/lib/version";

export function GitHubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function SiteHeader() {
  return (
    <HeaderFrame>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
        <div className="flex items-center gap-2.5">
          <Link
            href="/"
            aria-label="FiltersUI home"
            className="group/logo flex h-11 items-center rounded-[8px] transition-[scale] duration-150 ease-smooth active:scale-[0.96] motion-reduce:transition-none"
          >
            <Logo className="block h-7 w-auto" />
          </Link>
          <span className="rounded-full bg-surface-3 px-2 max-[400px]:hidden py-0.5 text-[12px] font-medium leading-[18px] text-mute">
            v{version}
          </span>
        </div>
        <nav aria-label="Site" className="flex items-center">
          <Link
            href="/install"
            className="me-4 inline-flex h-11 items-center whitespace-nowrap rounded-[4px] text-[14px] text-mute transition-[color] duration-200 ease-smooth hover:text-text"
          >
            Install
          </Link>
          <Link
            href="/about"
            className="me-3 inline-flex h-11 items-center whitespace-nowrap rounded-[4px] text-[14px] text-mute transition-[color] duration-200 ease-smooth hover:text-text"
          >
            About
          </Link>
          <ThemeSwitch />
          {/* Under 360px the row is full; the footer's GitHub link stands in. */}
          <a
            href={site.repoUrl}
            target="_blank"
            rel="noopener"
            aria-label="FiltersUI on GitHub (opens in a new tab)"
            className="-me-2.5 inline-flex size-11 items-center max-[359px]:hidden justify-center rounded-[10px] text-mute transition-[color] duration-200 ease-smooth hover:text-text"
          >
            <GitHubMark className="size-5" />
          </a>
        </nav>
      </div>
    </HeaderFrame>
  );
}
