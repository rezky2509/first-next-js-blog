"use client"

import {Eye, ImagePlus, KeyRound, MessageSquare} from 'lucide-react';
import {motion} from 'motion/react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

const CAPABILITIES = [
  {
    index: '01.',
    icon: MessageSquare,
    title: 'Real instant comments',
    stackTag: 'Convex Reactive Queries',
    body: 'Replies drop into the thread the moment they are committed. No polling timers, no manual page refresh.',
  },
  {
    index: '02.',
    icon: KeyRound,
    title: 'User & social OAuth',
    stackTag: 'Better Auth',
    body: 'Sign in with email and password or one-click GitHub and Google OAuth backed by typed Better Auth sessions.',
  },
  {
    index: '03.',
    icon: ImagePlus,
    title: 'Blog creation with images',
    stackTag: 'Convex File Storage',
    body: 'Compose posts and attach crisp cover photography stored in Convex and served directly from the edge.',
  },
  {
    index: '04.',
    icon: Eye,
    title: 'Live user online status',
    stackTag: 'Real-Time Presence',
    body: 'See every active reader and commenter on a post in real time so conversations feel immediate and alive.',
  },
];

export function CapabilitiesBento() {
  return (
    <section id="features" className="border-b border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-60px'}}
          transition={{duration: 0.6, ease: EASE_OUT_EXPO}}
          className="max-w-2xl"
        >
          <p className="text-xs font-medium tracking-widest text-muted-foreground mb-2">
            Capabilities
          </p>
          <h2
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground"
            style={{textWrap: 'balance'}}
          >
            Built for live publishing, not static pages.
          </h2>
        </motion.div>
      </div>

      {/* Hairline Swiss Grid: gap-px bg-border */}
      <div className="max-w-6xl mx-auto border-x border-t border-border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
        {CAPABILITIES.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{opacity: 0, y: 32}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-50px'}}
              transition={{
                delay: idx * 0.08,
                duration: 0.55,
                ease: EASE_OUT_EXPO,
              }}
              whileHover={{y: -5}}
              className="bg-background p-7 sm:p-8 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-6">
                  <Icon className="size-6 text-foreground" aria-hidden="true" />
                  <span className="text-xs font-medium text-muted-foreground tabular-nums">
                    {item.index}
                  </span>
                </div>
                <h3 className="text-lg font-bold tracking-tight text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {item.body}
                </p>
              </div>

              <p className="mt-6 pt-4 border-t border-border text-xs font-medium text-foreground">
                {item.stackTag}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
