"use client";

import { cn } from "@/registry/lib/cn";
import { CopyButton } from "@/components/copy/copy-button";
import { useStored } from "@/components/copy/use-stored";

export const MANAGERS = ["npm", "pnpm", "yarn", "bun"] as const;
export type Manager = (typeof MANAGERS)[number];
const RUN: Record<Manager, string> = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn", bun: "bunx --bun" };

/** "shadcn@latest add …" run the way the chosen package manager runs a package. */
export const shadcnCommand = (manager: Manager, args: string) => `${RUN[manager]} shadcn@latest ${args}`;

export const useManager = () => useStored<Manager>("fu:manager", "npm", MANAGERS);

export function ManagerPicker({ manager, onChange }: { manager: Manager; onChange: (manager: Manager) => void }) {
  return (
    <div role="group" aria-label="Package manager" className="-ms-2 flex items-center gap-1 text-[13px] leading-5">
      {MANAGERS.map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={m === manager}
          onClick={() => onChange(m)}
          className={cn(
            "inline-flex h-8 cursor-pointer items-center rounded-[9px] px-2 font-mono transition-[background-color,color] duration-200 ease-smooth",
            m === manager ? "text-text" : "text-dim hover:bg-wash hover:text-text",
          )}
        >
          {m}
        </button>
      ))}
    </div>
  );
}

export function CommandRow({ command, announce, copyLabel, className }: { command: string; announce: string; copyLabel: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 rounded-[12px] border border-card bg-page py-1.5 ps-4 pe-1.5", className)}>
      <code dir="ltr" className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1.5 font-mono text-[13px] leading-5 text-mute [mask-image:linear-gradient(to_right,#000_calc(100%-24px),transparent)] [scrollbar-width:none]">
        {command}
      </code>
      <CopyButton text={command} announce={announce} ariaLabel={copyLabel} />
    </div>
  );
}
