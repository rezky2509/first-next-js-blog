import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

import { LIVE_APP_URL } from "../components/blogShowcase";

const HEADLINE_WORDS = ["404", "NOT", "FOUND"];

// Meta Data only works on server Component
// If a page needs both metadata and hooks, keep metadata in the server file and render a client component 
// from it, as above. The alternative in a client component 
// is to write <title> and <meta> tags directly in the JSX, which React moves into <head>.
export const metadata: Metadata = {
  title: "404 Not found",
  description: "Unable to search page",
};

export default function Custom404() {
  return (
    <section className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-center px-4 sm:px-6 py-5 overflow-hidden">

      <p className="relative mb-6 text-xs sm:text-sm tracking-[0.2em] text-muted-foreground">
        NextNoob — Next.js, Convex, Better Auth &amp; Cloudflare Workers{" "}
        <span className="animate-blink text-foreground font-bold" aria-hidden="true">
          _
        </span>
      </p>

      <h1
        className="relative text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl max-w-4xl"
        style={{ textWrap: "balance" }}
      >
        {HEADLINE_WORDS.map((word) => (
          <span
            key={word}
            className="mr-4 sm:mr-6 inline-block align-bottom pb-1"
          >
            {word}
          </span>
        ))}
      </h1>

      <p className="relative mt-8 max-w-xl font-sans text-base sm:text-lg text-muted-foreground leading-relaxed">
        The page you are looking either doesn&apos;t exist or had been moved.
      </p>

      <div className="relative mt-10 flex flex-wrap items-center gap-3">
        <a
          href={LIVE_APP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <ArrowLeft
            className="size-4 transition-transform duration-150 group-hover:translate-x-1 shrink-0"
            aria-hidden="true"
          />
          <span>Go Back</span>
        </a>
      </div>
    </section>
  );
}