export type AuthProviderType = 'github' | 'google' | 'email';

export interface AuthUser {
  id: string;
  name: string;
  handle: string;
  email: string;
  provider: AuthProviderType;
  initials: string;
}

export interface BlogComment {
  id: string;
  postId: string;
  authorName: string;
  authorHandle: string;
  provider: AuthProviderType;
  body: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  topic: string;
  excerpt: string;
  content: string[];
  authorName: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  coverAlt: string;
}

export interface OnlineReader {
  id: string;
  name: string;
  initials: string;
  provider: AuthProviderType;
  activity: 'Reading' | 'Typing comment';
}

export const LIVE_APP_URL = 'https://nextnoob.okayke.workers.dev/';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_editorial_workspace_1797309932211.jpg',
  alt: 'Minimalist software engineer and writer workspace in natural daylight',
};

export const PRESET_COVERS = [
  {
    id: 'edge',
    label: 'Edge Architecture',
    src: '/src/assets/images/blog_cover_edge_architecture_1797309934479.jpg',
    alt: 'Minimalist slate blocks and frosted glass planes illuminated by daylight',
  },
  {
    id: 'sync',
    label: 'Reactive Sync',
    src: '/src/assets/images/blog_cover_realtime_sync_1797309933707.jpg',
    alt: 'Optical glass prisms refracting a cobalt light beam across textured paper',
  },
  {
    id: 'desk',
    label: 'Writer Studio',
    src: '/src/assets/images/blog_cover_creative_desk_1797309934915.jpg',
    alt: 'Custom mechanical keyboard, fountain pen, and espresso cup on travertine stone',
  },
];

export const INITIAL_POSTS: BlogPost[] = [
  {
    id: 'post-edge-sync',
    title: 'Replacing Polling with Reactive Convex Queries on Cloudflare Workers',
    topic: 'Architecture',
    excerpt:
      'How NextNoob streams comment mutations and reader presence to connected browsers with zero manual WebSocket boilerplate.',
    content: [
      'Traditional blog comment sections feel disconnected from the rest of the web: you submit a reply, wait for a full mutation roundtrip, and refresh to see if anyone else responded.',
      'With Next.js App Router deployed at the edge via Cloudflare Workers and backed by Convex reactive queries, every subscribed client receives deterministic state updates the moment a comment is committed.',
      'Combined with Better Auth session validation and Convex file storage for crisp cover photography, publishing and reading happen inside one unified real-time loop.',
    ],
    authorName: 'Rezqy Dwi',
    publishedAt: 'December 12, 2026',
    readTime: '4 min read',
    coverImage: '/src/assets/images/blog_cover_realtime_sync_1797309933707.jpg',
    coverAlt: 'Optical glass prisms refracting a cobalt light beam across textured paper',
  },
  {
    id: 'post-better-auth',
    title: 'Frictionless Social OAuth and Session Security with Better Auth',
    topic: 'Authentication',
    excerpt:
      'Supporting GitHub, Google, and email sign-in in a single TypeScript auth layer without leaking session state across edge workers.',
    content: [
      'Authentication often slows down lightweight publishing apps. Readers want to leave a thought using an existing GitHub or Google identity rather than filling out a five-field registration form.',
      'Better Auth gives NextNoob unified session cookies, CSRF protection, and social OAuth providers while keeping email-and-password authentication first-class.',
      'Once authenticated, your verified profile attaches seamlessly to every article you publish and every live comment you post.',
    ],
    authorName: 'Nadia Tan',
    publishedAt: 'December 09, 2026',
    readTime: '3 min read',
    coverImage: '/src/assets/images/blog_cover_edge_architecture_1797309934479.jpg',
    coverAlt: 'Minimalist slate blocks and frosted glass planes illuminated by daylight',
  },
];

export const INITIAL_COMMENTS: BlogComment[] = [
  {
    id: 'c-1',
    postId: 'post-edge-sync',
    authorName: 'Sora Takahashi',
    authorHandle: '@sorat',
    provider: 'github',
    body: 'Tested this across two browser windows earlier—watching comments appear without touching refresh feels remarkably snappy.',
    createdAt: '2m ago',
  },
  {
    id: 'c-2',
    postId: 'post-edge-sync',
    authorName: 'Elena Vance',
    authorHandle: 'elena.vance@gmail.com',
    provider: 'google',
    body: 'The online reader presence bar makes technical essays feel much more collaborative than static markdown blogs.',
    createdAt: 'Just now',
  },
  {
    id: 'c-3',
    postId: 'post-better-auth',
    authorName: 'Marcus Lind',
    authorHandle: '@mlind',
    provider: 'github',
    body: 'Better Auth alongside Convex mutations is such a clean TypeScript pairing for Cloudflare Workers.',
    createdAt: '5m ago',
  },
];

export const INITIAL_ONLINE_READERS: OnlineReader[] = [
  {
    id: 'r-1',
    name: 'Sora Takahashi',
    initials: 'ST',
    provider: 'github',
    activity: 'Reading',
  },
  {
    id: 'r-2',
    name: 'Elena Vance',
    initials: 'EV',
    provider: 'google',
    activity: 'Typing comment',
  },
  {
    id: 'r-3',
    name: 'Daniel Park',
    initials: 'DP',
    provider: 'email',
    activity: 'Reading',
  },
];

export const EXTRA_SIMULATED_READERS: OnlineReader[] = [
  {
    id: 'r-4',
    name: 'Amina Patel',
    initials: 'AP',
    provider: 'github',
    activity: 'Reading',
  },
  {
    id: 'r-5',
    name: 'Lucas Meyer',
    initials: 'LM',
    provider: 'google',
    activity: 'Typing comment',
  },
];

export const SIMULATED_PEER_COMMENTS: Array<{
  authorName: string;
  authorHandle: string;
  provider: AuthProviderType;
  body: string;
}> = [
  {
    authorName: 'Amina Patel',
    authorHandle: '@aminap',
    provider: 'github',
    body: 'Just signed in via GitHub OAuth—uploading a cover image and seeing it live on the edge took seconds.',
  },
  {
    authorName: 'Lucas Meyer',
    authorHandle: 'lucas.meyer@gmail.com',
    provider: 'google',
    body: 'Love how NextNoob keeps the reading layout distraction-free while comments stay live underneath.',
  },
];

export const PRESET_AUTH_USERS: Record<'github' | 'google', AuthUser> = {
  github: {
    id: 'u-github',
    name: 'Alex Rivera',
    handle: '@arivera-dev',
    email: 'alex@github.example',
    provider: 'github',
    initials: 'AR',
  },
  google: {
    id: 'u-google',
    name: 'Claire Lin',
    handle: 'claire.lin@gmail.com',
    email: 'claire.lin@gmail.com',
    provider: 'google',
    initials: 'CL',
  },
};
