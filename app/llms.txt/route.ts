import { HOME_SEO } from "@/lib/seo";
import { itemUrl, registryJsonUrl, site } from "@/lib/site";
import { ITEMS } from "@/registry/items";

export const dynamic = "force-static";

const GROUPS = [
  { kind: "filter", title: "Filters" },
  { kind: "basic", title: "Basics" },
  { kind: "block", title: "Full sets" },
] as const;

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${HOME_SEO.description}`,
    "",
    "Needs React 19, Tailwind CSS 4.2 or later and TypeScript. Dark by default; the install guide has the light theme.",
    "",
    "## Install",
    "",
    "- Set up shadcn once per project: `npx shadcn@latest init`",
    `- Add an item: \`npx shadcn@latest add ${registryJsonUrl("<name>")}\``,
    `- Or add \`"registries": { "@filtersui": "${site.url}/r/{name}.json" }\` to components.json, then \`npx shadcn@latest add @filtersui/<name>\``,
    "- Files go into components/filters-ui. Each item's page has a usage example and a ready prompt for AI tools.",
    `- [Install guide](${site.url}/install)`,
    `- [Registry index](${registryJsonUrl("registry")})`,
    ...GROUPS.flatMap(({ kind, title }) => [
      "",
      `## ${title}`,
      "",
      ...ITEMS.filter((item) => item.kind === kind).map(
        (item) => `- [${item.title}](${itemUrl(item.slug)}): ${item.description} Name: \`${item.slug}\`. Registry: ${registryJsonUrl(item.slug)}`,
      ),
    ]),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
