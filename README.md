# Next Blog
 
A blog management app built with Next.js, Convex and Better Auth. Signed-in users can publish posts with cover images, comment in real time and see who else is reading a post.

BIG SHOUT OUT TO JAN MARSHALL https://www.youtube.com/@janmarshalcoding For the reference. This is just a learning project for NExtjs with Backend As Service
 
## Features
 
- Email and password sign-up, login and logout
- Create posts with an image upload (JPG or PNG, under 5 MB)
- Blog list showing the latest 8 posts, cached with Next.js `"use cache"`
- Live comments (`preloadQuery` + `usePreloadedQuery`)
- "Viewing now" avatars using Convex Presence
- Search across post titles and bodies
- Light and dark themes
 
## Tech stack
 
| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components), React 19, TypeScript |
| Backend | Convex (database, file storage, server functions) |
| Auth | Better Auth via `@convex-dev/better-auth` |
| UI | Tailwind CSS 4, shadcn, Base UI, Sonner |
| Forms | TanStack Form, Zod |
 
## Getting started
 
### Prerequisites
 
- [Bun](https://bun.sh)
- A Convex deployment (local or cloud)
 
### 1. Install
 
```bash
git clone https://github.com/rezky2509/first-next-js-blog.git
cd first-next-js-blog
bun install
```
 
### 2. Start Convex
 
```bash
bunx convex dev
```
 
Keep this running. It creates the deployment and generates `convex/_generated`.
 
### 3. Set environment variables
 
In `.env.local` (the URLs below are for a local deployment):
 
```bash
NEXT_PUBLIC_CONVEX_URL=http://127.0.0.1:3210
NEXT_PUBLIC_CONVEX_SITE_URL=http://127.0.0.1:3211
```
 
On the Convex deployment, in a second terminal:
 
```bash
bunx convex env set SITE_URL http://localhost:3000
bunx convex env set BETTER_AUTH_SECRET "$(openssl rand -base64 32)"
```
 
### 4. Run the app
 
```bash
bun run dev
```
 
Open [http://localhost:3000](http://localhost:3000).
 
## Scripts
 
| Command | Description |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Create a production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Run ESLint |
 
## Routes
 
| Route | Description | Login required |
|---|---|---|
| `/` | Home | No |
| `/blogs` | Latest posts | Yes |
| `/blog/[blogId]` | Post, comments and presence | Yes |
| `/create` | New post | Yes |
| `/auth/login`, `/auth/sign-up` | Authentication | No |
 
## Project structure
 
```
app/              Pages, layouts, server action and Zod schemas
components/ui/    Base UI components
components/web/   App components (navbar, comments, search, presence)
convex/           Schema and backend functions
lib/              Auth client, auth server and utilities
proxy.ts          Redirects visitors without a session cookie
```
 
## Data model
 
- **posts:** `title`, `body`, `authorId`, `imageStorageId` (optional)
- **comments:** `postId`, `authorId`, `authorName`, `body`
 
## Deployment notes
 
- Set the two `NEXT_PUBLIC_` variables to your cloud deployment URLs, and `SITE_URL` to your live domain.
- In `next.config.ts`, add your Convex hostname to `images.remotePatterns` and remove `dangerouslyAllowLocalIP`.
 
## Roadmap
 
- Infinite scroll on the blog list
 
## Further notes
 
Learning notes are in `BAAS.md`, `routing.md`, `nextJS-jargon.md`, `tanstackForm.md`, `shadcnTheming.md` and `darkTheme.md`.
 
