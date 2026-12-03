import { HOME_SEO } from "@/lib/seo";
import { itemUrl, registryJsonUrl, site } from "@/lib/site";
import { version } from "@/lib/version";
import { ITEMS } from "@/registry/items";

export const dynamic = "force-static";

const GROUPS = [
  { kind: "filter", title: "Filters" },
  { kind: "basic", title: "Basics" },
  { kind: "block", title: "Full sets" },
] as const;

const count = (kind: (typeof GROUPS)[number]["kind"]) => ITEMS.filter((item) => item.kind === kind).length;

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${HOME_SEO.description} Listed in the shadcn registry directory as @filtersui.`,
    "",
    `${site.name} is a free collection of filter cards for search and listing pages. Each one is a React file that goes into your project and is yours to change. Version ${version}, by ${site.author.name} (${site.author.url}).`,
    "",
    `- ${ITEMS.length} items: ${count("filter")} filters, ${count("basic")} basics and ${count("block")} full sets.`,
    "- Needs React 19, Tailwind CSS 4.2 or later and TypeScript. The only packages it uses are clsx and tailwind-merge.",
    "- Not built on shadcn/ui: it needs none of shadcn's components or theme. The shadcn CLI only copies the files in.",
    "- Most come with loading, error, empty and disabled states. All of them work with a keyboard and a screen reader, lay out right to left, and print numbers and dates in the user's locale.",
    "- Dark by default. Every colour is a CSS variable; the install guide has the light set for :root and the dark set for .dark.",
    `- MIT licence. Source: ${site.repoUrl}`,
    "",
    "## Install with the shadcn CLI",
    "",
    `${site.name} is in the shadcn registry directory, so the shadcn CLI and its MCP server find it by name with no setup.`,
    "",
    "- Set up shadcn once per project, if there is no components.json yet: `npx shadcn@latest init`",
    "- Add an item by name: `npx shadcn@latest add @filtersui/<name>`",
    `- Or by its URL: \`npx shadcn@latest add ${registryJsonUrl("<name>")}\``,
    "- List every item: `npx shadcn@latest search @filtersui`",
    "- Let an AI assistant find and add items through shadcn's MCP server: `npx shadcn@latest mcp init --client claude` (or `cursor`, `vscode`, `codex`)",
    "- Update an item: add it again with `--overwrite`. This replaces its files, edits included.",
    "- Files go into components/filters-ui.",
    `- [shadcn directory entry](${site.shadcnDirectoryUrl})`,
    `- [Registry index](${registryJsonUrl("registry")})`,
    "",
    "## Without shadcn",
    "",
    "- Copy the files from an item's Code tab, then install clsx and tailwind-merge.",
    "- Each item's page also has a ready prompt for Claude Code, Cursor, v0 or Lovable that says what to install and how to connect your data.",
    "",
    "## Docs",
    "",
    `- [Install guide](${site.url}/install): set up, add a filter, use it, light and dark colours, add by name, with an AI prompt, without shadcn, update a filter, if something looks off`,
    `- [Film](${site.url}/film): the library in 28 seconds`,
    `- [About](${site.url}/about)`,
    `- [GitHub](${site.repoUrl}): the README, with notes on each release`,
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
