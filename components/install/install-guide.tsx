"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/registry/lib/cn";
import { site } from "@/lib/site";
import { CopyButton } from "@/components/copy/copy-button";
import { CommandRow, ManagerPicker, shadcnCommand, useManager, type Manager } from "@/components/copy/command";

export type GuideCode = { title: string; source: string; html: string };

const PACKAGE_ADD: Record<Manager, string> = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" };

const TEXT_LINK =
  "rounded-[4px] text-text underline decoration-control-border decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-200 ease-smooth hover:decoration-current";

const Mono = ({ children }: { children: ReactNode }) => (
  <code dir="ltr" className="rounded-[6px] bg-surface-3 px-1.5 py-0.5 font-mono text-[0.88em] text-text">
    {children}
  </code>
);

const Note = ({ children }: { children: ReactNode }) => <p className="text-[15px] leading-6 text-pretty text-mute">{children}</p>;

function Command({ command, label }: { command: string; label: string }) {
  return <CommandRow command={command} announce="Command copied" copyLabel={label} className="bg-panel" />;
}

function CodeBlock({ code, className }: { code: GuideCode; className?: string }) {
  return (
    <div className="overflow-hidden rounded-[12px] border border-card bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-card py-1.5 ps-4 pe-1.5">
        <span dir="ltr" className="min-w-0 truncate font-mono text-[12.5px] leading-5 text-dim">
          {code.title}
        </span>
        <CopyButton text={code.source} announce="Code copied" ariaLabel={`Copy ${code.title}`} />
      </div>
      <div dir="ltr" className={cn("fu-code fu-scroll overflow-auto", className)} dangerouslySetInnerHTML={{ __html: code.html }} />
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <li className="relative flex gap-4 pb-10 last:pb-0 before:absolute before:inset-s-[13.5px] before:top-9 before:bottom-1 before:w-px before:bg-card-border last:before:hidden">
      <span
        aria-hidden="true"
        className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface-3 text-[13px] font-semibold tabular-nums text-text"
      >
        {n}
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-3 pt-0.5">
        <h2 className="text-[17px] font-semibold leading-6 text-text">{title}</h2>
        {children}
      </div>
    </li>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="flex flex-col gap-3 border-t border-card pt-10">
      <h2 id={id} className="text-[20px] font-semibold leading-7 tracking-[-0.01em] text-text">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function InstallGuide({
  registryUrl,
  slug,
  usage,
  theme,
}: {
  registryUrl: string;
  slug: string;
  usage: GuideCode;
  theme: GuideCode;
}) {
  const [manager, setManager] = useManager();
  const run = (args: string) => shadcnCommand(manager, args);

  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <ManagerPicker manager={manager} onChange={setManager} />
        <ol className="flex flex-col">
          <Step n={1} title="Set up the shadcn CLI">
            <Note>
              FiltersUI uses it only to copy files into your project. Once per project, and skip it if you have a{" "}
              <Mono>components.json</Mono> file.
            </Note>
            <Command command={run("init")} label="Copy setup command" />
            <Note>Press Enter to take the defaults.</Note>
          </Step>
          <Step n={2} title="Add a filter">
            <Command command={run(`add ${registryUrl}`)} label="Copy add command" />
            <Note>
              The files go into <Mono>components/filters-ui</Mono> and are yours to change. Each filter’s page has its
              own command under Install.
            </Note>
          </Step>
          <Step n={3} title="Use it">
            <CodeBlock code={usage} />
            <Note>Each filter’s page has a full example under Code.</Note>
          </Step>
        </ol>
      </div>

      <Section id="theme" title="Light and dark">
        <Note>
          Filters are dark out of the box. To follow your app’s light and dark mode, add this to your global CSS. It uses
          the <Mono>.dark</Mono> class, as shadcn does.
        </Note>
        <CodeBlock code={theme} className="max-h-[320px]" />
      </Section>

      <Section id="by-name" title="Add by name">
        <Note>
          FiltersUI is listed in the{" "}
          <a href={site.shadcnDirectoryUrl} target="_blank" rel="noopener" className={TEXT_LINK}>
            shadcn directory
          </a>
          , so you can add any filter by its name:
        </Note>
        <Command command={run(`add @filtersui/${slug}`)} label="Copy add by name command" />
        <Note>Your AI assistant can now find and add filters too, through shadcn’s MCP server:</Note>
        <Command command={run("mcp init --client claude")} label="Copy MCP setup command" />
        <Note>
          For Cursor, VS Code or Codex, use <Mono>cursor</Mono>, <Mono>vscode</Mono> or <Mono>codex</Mono> in place of{" "}
          <Mono>claude</Mono>.
        </Note>
      </Section>

      <Section id="prompt" title="With an AI prompt">
        <Note>
          Open a{" "}
          <Link href="/#filters" className={TEXT_LINK}>
            filter
          </Link>{" "}
          and copy its prompt for Claude Code, Cursor, v0 or Lovable. It tells your AI what to install and how to connect
          your data.
        </Note>
      </Section>

      <Section id="no-shadcn" title="Without shadcn">
        <Note>Copy the files from a filter’s Code tab, then install the two packages they use:</Note>
        <Command command={`${PACKAGE_ADD[manager]} clsx tailwind-merge`} label="Copy package install command" />
      </Section>

      <Section id="update" title="Update a filter">
        <Note>Run its add command again with overwrite on. This replaces the files, your edits included.</Note>
        <Command command={run(`add ${registryUrl} --overwrite`)} label="Copy update command" />
      </Section>

      <Section id="help" title="If something looks off">
        <ul className="flex list-disc flex-col gap-2 ps-5 text-[15px] leading-6 text-pretty text-mute marker:text-dim">
          <li>
            Buttons or fields look wrong: a global style such as <Mono>{"button { padding: 8px }"}</Mono> outside a layer
            beats Tailwind. Move it into <Mono>@layer base</Mono>.
          </li>
          <li>Spacing missing at the start or end of a row: update to Tailwind CSS 4.2 or later.</li>
        </ul>
      </Section>
    </div>
  );
}
