import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { GitHubMark, SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { ABOUT_SEO, aboutJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { buttonClasses } from "@/registry/ui/button-classes";

export const metadata: Metadata = pageMetadata({ title: ABOUT_SEO.title, description: ABOUT_SEO.description, path: "/about" });

const TEXT_LINK =
  "rounded-[4px] text-text underline decoration-control-border decoration-1 underline-offset-[3px] transition-[text-decoration-color] duration-200 ease-smooth hover:decoration-current";

export default function About() {
  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd data={aboutJsonLd()} />
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-24 sm:px-8 sm:pb-28">
        <section className="max-w-[640px] pt-14 sm:pt-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-text sm:text-[40px]">
            {site.author.name}
          </h1>
          <p className="mt-3 text-[16px] leading-[1.55] text-mute sm:text-[17px]">
            Product designer and design engineer
          </p>

          <div className="mt-10 space-y-5 text-[16px] leading-[1.65] text-pretty text-mute sm:text-[17px]">
            <p className="text-text">I lead concepts from 0 to 1. I design products and I ship them in code.</p>
            <p>
              I’ve done this for more than 12 years because I love technology. These days that means AI agents. I
              build with them every day, and I keep thinking about how people work with them: how you hand an agent a
              task, check what it did and step in when it gets it wrong.
            </p>
            <p>
              When something makes me curious, I build it. FiltersUI grew out of the filters I designed for a car
              search concept. I rebuilt them as a free, open-source library, and more will follow.
            </p>
            <p>
              My other library is{" "}
              <a href="https://ai-agents-ui-iota.vercel.app" target="_blank" rel="noopener" className={TEXT_LINK}>
                Agent Parts
              </a>
              , interface parts for AI agents. I also{" "}
              <a href={`${site.author.url}/writing/`} target="_blank" rel="noopener" className={TEXT_LINK}>
                write about design
              </a>{" "}
              on my site.
            </p>
            <p>I work US and European hours, and I’m open to full-time roles and long contracts.</p>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={site.author.url}
              target="_blank"
              rel="noopener"
              className={buttonClasses({ size: "lg" })}
            >
              Visit eugenesanu.com
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={`${site.author.url}/contact/`}
              target="_blank"
              rel="noopener"
              className={buttonClasses({ variant: "secondary", size: "lg" })}
            >
              Get in touch
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={site.author.github}
              target="_blank"
              rel="noopener"
              className={buttonClasses({ variant: "secondary", size: "lg", before: true })}
            >
              <GitHubMark className="size-5" />
              GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
