"use client"

import {useRef} from 'react';
import {ArrowRight} from 'lucide-react';
import {motion, useScroll, useTransform} from 'motion/react';
import {LIVE_APP_URL} from '../blogShowcase';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];
const HEADLINE_WORDS = ['Write.', 'Read.', 'Talk', 'live.'];


export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const {scrollYProgress} = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const accentY = useTransform(scrollYProgress, [0, 1], [0, 110]);

  return (
    <>
      <section
        ref={heroRef}
        className="relative mx-auto flex min-h-[82vh] max-w-6xl flex-col justify-center px-4 sm:px-6 py-5 overflow-hidden"
      >

        <motion.div
          style={{y: accentY}}
          animate={{rotate: 360}}
          transition={{duration: 30, repeat: Infinity, ease: 'linear'}}
          aria-hidden="true"
          className="pointer-events-none absolute right-24 top-40 hidden size-40 bg-accent md:block"
        />

        {/* Editorial terminal-inspired eyebrow without mechanical slashes */}
        <motion.p
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.4}}
          className="relative mb-6 text-xs sm:text-sm tracking-[0.2em] text-muted-foreground"
        >
          NextNoob — Next.js, Convex, Better Auth &amp; Cloudflare Workers{' '}
          <span className="animate-blink text-foreground font-bold" aria-hidden="true">
            _
          </span>
        </motion.p>

        {/* Masked kinetic display typography */}
        <h1
          className="relative text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl max-w-4xl"
          style={{textWrap: 'balance'}}
        >
          {HEADLINE_WORDS.map((word, index) => (
            <span
              key={word}
              className="mr-4 sm:mr-6 inline-block overflow-hidden align-bottom pb-1"
            >
              <motion.span
                className={`inline-block ${
                  index === 3 ? 'bg-accent px-3 text-accent-foreground' : ''
                }`}
                initial={{y: '115%'}}
                animate={{y: 0}}
                transition={{
                  delay: 0.12 + index * 0.11,
                  duration: 0.75,
                  ease: EASE_OUT_EXPO,
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.65, duration: 0.6, ease: EASE_OUT_EXPO}}
          className="relative mt-8 max-w-xl font-sans text-base sm:text-lg text-muted-foreground leading-relaxed"
        >
          A full-stack blog where the conversation moves. Publish articles with
          uploaded images, sign in with email or your social account, watch Convex
          comments land live, and preview active readers on the page.
        </motion.p>

        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{delay: 0.85, duration: 0.6, ease: EASE_OUT_EXPO}}
          className="relative mt-10 flex flex-wrap items-center gap-3"
        >
          <a
            href={LIVE_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>Explore NextNoob Live</span>
            <ArrowRight
              className="size-4 transition-transform duration-150 group-hover:translate-x-1 shrink-0"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </section>
    </>
  );
}
