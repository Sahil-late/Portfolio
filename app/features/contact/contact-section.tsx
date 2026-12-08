
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "../../lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="container-width py-28">
      <div className="rounded-3xl bg-accent p-8 text-black sm:p-14 md:p-20">
        <p className="mb-6 text-xs uppercase tracking-[0.25em]">
          Have a project in mind?
        </p>

        <h2 className="max-w-3xl font-display text-5xl font-bold leading-tight tracking-tight sm:text-7xl">
          Let&apos;s create something meaningful.
        </h2>

        <div className="mt-12 flex flex-wrap gap-4">
          <Link
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full bg-black px-6 py-4 text-sm font-semibold text-white transition-transform hover:scale-105"
          >
            GitHub <ArrowUpRight size={17} />
          </Link>

          <Link
            href={`https://${siteConfig.linkedin}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-full border border-black/30 px-6 py-4 text-sm font-semibold transition-colors hover:bg-black hover:text-white"
          >
            LinkedIn <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}
