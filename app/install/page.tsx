import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { InstallGuide, type GuideCode } from "@/components/install/install-guide";
import { highlight, type CodeLang } from "@/lib/highlight";
import { cssVariablesOf, getItemFiles } from "@/lib/registry-files";
import { INSTALL_SEO, pageMetadata } from "@/lib/seo";
import { registryJsonUrl, site } from "@/lib/site";
import { TOKENS, type TokenName } from "@/lib/theme";
import { ITEMS } from "@/registry/items";

export const metadata: Metadata = pageMetadata({ title: INSTALL_SEO.title, description: INSTALL_SEO.description, path: "/install" });

const SLUG = "range-histogram";

const USAGE = `"use client";

import { useState } from "react";
import { RangeHistogram } from "@/components/filters-ui/filters/range-histogram";
import { FilterCard } from "@/components/filters-ui/ui/filter-card";
import type { RangeValue } from "@/components/filters-ui/ui/range-chart";

export function PriceFilter() {
  const [price, setPrice] = useState<RangeValue>([null, null]);

  return (
    <FilterCard title="Price" onClear={() => setPrice([null, null])} defaultOpen>
      <RangeHistogram min={0} max={100000} step={1000} value={price} onChange={setPrice} />
    </FilterCard>
  );
}`;

const REGISTRIES = `{
  "registries": {
    "@filtersui": "${site.url}/r/{name}.json"
  }
}`;

/** Every colour the library's files read: light on :root, dark under .dark. */
function themeCss() {
  const variables = cssVariablesOf(ITEMS.flatMap((item) => getItemFiles(item).files.map((file) => file.source)));
  const block = (selector: string, value: (name: string, dark: string) => string) =>
    `${selector} {\n${variables.map((v) => `  ${v.name}: ${value(v.name, v.fallback)};`).join("\n")}\n}`;
  return `${block(":root", (name) => TOKENS[name as TokenName].light)}\n\n${block(".dark", (_, dark) => dark)}`;
}

const code = async (title: string, source: string, lang: CodeLang): Promise<GuideCode> => ({ title, source, html: await highlight(source, lang) });

export default async function Install() {
  const [usage, theme, registries] = await Promise.all([
    code("components/price-filter.tsx", USAGE, "tsx"),
    code("app/globals.css", themeCss(), "css"),
    code("components.json", REGISTRIES, "ts"),
  ]);

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-24 sm:px-8 sm:pb-28">
        <div className="max-w-[720px] pt-14 sm:pt-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-text sm:text-[40px]">Install</h1>
          <p className="mt-3 text-[16px] leading-[1.55] text-mute sm:text-[17px]">Add a filter to your React app in a minute</p>
          <p className="mt-6 text-[15px] leading-6 text-pretty text-dim">
            Needs React 19, Tailwind CSS 4.2 or later and TypeScript. Works in Next.js, Vite and other React apps.
          </p>
          <div className="mt-10">
            <InstallGuide registryUrl={registryJsonUrl(SLUG)} slug={SLUG} usage={usage} theme={theme} registries={registries} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
