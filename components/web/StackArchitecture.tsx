"use client"
import {useState} from 'react';
import {ArrowRight, Check, Copy} from 'lucide-react';
import {motion} from 'motion/react';
import {LIVE_APP_URL} from '../blogShowcase';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICON_CLASS = 'size-5 sm:size-6 shrink-0 dark:fill-white';

const STACK_ROWS = [
  {
    svg: (
      <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="#000000">
        <title>Next.js</title>
        <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
      </svg>
    ),
    name: 'Next.js',
    role: 'App Router & React Server Components',
    excerpt:
      'Delivers fast initial HTML, structured nested layouts, and seamless hydration into interactive writing and reading views.',
    meta: 'Framework · SSR & RSC',
  },
  {
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={ICON_CLASS} fill="#000000">
        <title>Convex</title>
        <path d="M15.09 18.916c3.488-.387 6.776-2.246 8.586-5.348-.857 7.673-9.247 12.522-16.095 9.545a3.47 3.47 0 0 1-1.547-1.314c-1.539-2.417-2.044-5.492-1.318-8.282 2.077 3.584 6.3 5.78 10.374 5.399m-10.501-7.65c-1.414 3.266-1.475 7.092.258 10.24-6.1-4.59-6.033-14.41-.074-18.953a3.44 3.44 0 0 1 1.893-.707c2.825-.15 5.695.942 7.708 2.977-4.09.04-8.073 2.66-9.785 6.442m11.757-5.437C14.283 2.951 11.053.992 7.515.933c6.84-3.105 15.253 1.929 16.17 9.37a3.6 3.6 0 0 1-.334 2.02c-1.278 2.594-3.647 4.607-6.416 5.352 2.029-3.763 1.778-8.36-.589-11.847" />
      </svg>
    ),
    name: 'Convex',
    role: 'Reactive Database & File Storage',
    excerpt:
      'Streams instant comment mutations, real-time online reader presence, and uploaded cover images directly to every open client.',
    meta: 'Backend · Real-Time Sync',
  },
  {
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={ICON_CLASS} fill="#000000">
        <title>Better Auth</title>
        <path d="M0 3.39v17.22h5.783V15.06h6.434V8.939H5.783V3.39ZM12.217 8.94h5.638v6.122h-5.638v5.548H24V3.391H12.217Z" />
      </svg>
    ),
    name: 'Better Auth',
    role: 'User Sessions & Social OAuth',
    excerpt:
      'Handles email-and-password accounts alongside one-click GitHub and Google OAuth authentication with typed session validation.',
    meta: 'Auth · OAuth & Credentials',
  },
  {
    svg: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={ICON_CLASS} fill="#000000">
        <title>Cloudflare Workers</title>
        <path d="m8.213.063 8.879 12.136-8.67 11.739h2.476l8.665-11.735-8.89-12.14Zm4.728 0 9.02 11.992-9.018 11.883h2.496L24 12.656v-1.199L15.434.063ZM7.178 2.02.01 11.398l-.01 1.2 7.203 9.644 1.238-1.676-6.396-8.556 6.361-8.313Z" />
      </svg>
    ),
    name: 'Cloudflare Workers',
    role: 'Global Edge Runtime',
    excerpt:
      'Runs the entire NextNoob web application close to readers worldwide at nextnoob.okayke.workers.dev with minimal latency.',
    meta: 'Edge · Deployment',
  },
];

export function StackArchitecture() {
  const [copied, setCopied] = useState(false);

  async function handleCopyUrl() {
    try {
      await navigator.clipboard.writeText(LIVE_APP_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <>
      {/* Kinetic Stack Index List inspired by reference blog list */}
      <section id="stack" className="py-10 lg:py-24 border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{opacity: 0, y: 12}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-60px'}}
            transition={{duration: 0.55, ease: EASE_OUT_EXPO}}
            className="mb-10"
          >
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground mb-2">
              The Stack
            </h2>
            <p className="text-sm text-muted-foreground">
              4 core layers powering NextNoob in production
            </p>
          </motion.div>

          <ul className="border-t border-border">
            {STACK_ROWS.map((item, idx) => (
              <motion.li
                key={item.name}
                initial={{opacity: 0, y: 20}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, margin: '-40px'}}
                transition={{
                  delay: idx * 0.07,
                  duration: 0.5,
                  ease: EASE_OUT_EXPO,
                }}
                className="border-b border-border"
              >
                <div className="group py-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-4">
                  <div className="max-w-2xl">

                  <div className="flex items-center gap-3 transition-transform duration-200 group-hover:translate-x-2">
                    {item.svg}
                    <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                      {item.name}
                      <span className="font-normal text-muted-foreground text-base sm:text-lg">
                        {' '}— {item.role}
                      </span>
                    </h1>
                  </div>
                          
                    <p className="mt-2 font-sans text-sm text-muted-foreground leading-relaxed">
                      {item.excerpt}
                    </p>
                    
                  </div>
                  <p className="text-xs font-medium text-muted-foreground whitespace-nowrap shrink-0">
                    {item.meta}
                  </p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      {/* Conversion CTA Section */}
      <section
        id="deploy"
        className="py-20 lg:py-24 bg-primary text-primary-foreground border-b border-border"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-50px'}}
            transition={{duration: 0.65, ease: EASE_OUT_EXPO}}
            className="max-w-3xl"
          >
            <p className="text-xs tracking-[0.2em] opacity-75 mb-4">
              Live on Cloudflare Workers
            </p>
            <h2
              className="text-4xl sm:text-6xl font-extrabold tracking-tighter leading-[0.98] mb-6"
              style={{textWrap: 'balance'}}
            >
              Read the posts. Drop a live reply.
            </h2>
            <p className="font-sans text-base sm:text-lg opacity-80 leading-relaxed mb-8 max-w-xl">
              Visit the production deployment of NextNoob to sign in with
              Better Auth, create an image-backed post, and watch Convex sync
              live comments.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={LIVE_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-bold text-accent-foreground hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                <span>Open nextnoob.okayke.workers.dev</span>
                <ArrowRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-1 shrink-0"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyUrl}
                className="inline-flex items-center gap-2 border border-primary-foreground/30 px-5 py-3.5 text-sm font-bold text-primary-foreground hover:border-primary-foreground transition-colors whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-accent" aria-hidden="true" />
                    <span>Copied URL</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    <span>Copy app URL</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="py-10 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <span className="text-base font-extrabold tracking-tighter text-foreground">
              NextNoob
            </span>
            <p className="text-xs text-muted-foreground mt-1">
              Next.js · Convex · Better Auth · Cloudflare Workers
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
