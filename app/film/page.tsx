import Link from "next/link";
import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FILM, FILM_SEO, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { buttonClasses } from "@/registry/ui/button-classes";

export const metadata: Metadata = pageMetadata({ title: FILM_SEO.title, description: FILM_SEO.description, path: "/film" });

export default function Film() {
  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pb-24 sm:px-8 sm:pb-28">
        <section className="pt-14 sm:pt-16">
          <h1 className="text-[34px] font-semibold leading-[1.1] tracking-[-0.025em] text-text sm:text-[40px]">{FILM_SEO.heading}</h1>
          <p className="mt-3 max-w-[760px] text-[16px] leading-[1.55] text-pretty text-mute sm:text-[17px]">{FILM_SEO.lead}</p>
          {/* Nothing is fetched until play is pressed: the film has sound, so it never starts by itself. */}
          <video
            controls
            playsInline
            preload="none"
            poster={FILM.poster}
            width={1920}
            height={1080}
            aria-label={FILM_SEO.heading}
            className="mt-8 block aspect-video h-auto w-full rounded-[20px] border border-card bg-panel outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-solid focus-visible:outline-accent-soft"
          >
            <source src={FILM.video} type="video/mp4" />
          </video>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/install" className={buttonClasses({ size: "lg" })}>
              Get started
            </Link>
            <a href={site.repoUrl} target="_blank" rel="noopener" className={buttonClasses({ variant: "secondary", size: "lg" })}>
              View on GitHub
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
