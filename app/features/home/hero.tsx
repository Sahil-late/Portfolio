
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../lib/constants";

export function Hero() {
  return (
    <section className="container-width flex min-h-[560px] flex-col justify-center py-16 sm:min-h-[620px] sm:py-20">
      <div className="mb-6 flex items-center gap-3">
        <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
        <span className="text-xs uppercase tracking-[0.25em] text-muted">
          Available for opportunities
        </span>
      </div>

      <p className="mb-5 text-sm uppercase tracking-[0.2em] text-muted">
        Hello, I&apos;m {siteConfig.name}
      </p>

      <h1 className="max-w-5xl font-display text-6xl font-bold leading-[0.98] tracking-[-0.06em] sm:text-7xl md:text-8xl lg:text-9xl">
        Full-Stack
        <br />
        <span className="text-accent">Developer.</span>
      </h1>

      <div className="mt-10 flex flex-col justify-between gap-8 md:flex-row  md:items-end">
        <p className="max-w-md text-lg leading-relaxed text-muted">
          {siteConfig.tagline}
        </p>

        <div className="flex flex-wrap gap-3 ">
          <Link
            href="#work"
            className="flex items-center gap-3 rounded-full bg-accent px-6 py-4 font-semibold text-black transition-transform hover:scale-105"
          >
            Explore my work <ArrowUpRight size={18} />
          </Link>

          <Link
            href="#contact"
            className="rounded-full border border-white/20 px-6 py-4 transition-colors hover:border-accent hover:text-accent"
          >
            Get in touch
          </Link>
        </div>
      </div>

      <div className="mt-12 flex items-center gap-3 text-xs uppercase tracking-widest text-muted sm:mt-16">
        <ArrowDown size={16} />
        Scroll to explore
      </div>
    </section>
  );
}
