/* eslint-disable @typescript-eslint/ban-ts-comment */
import * as Sentry from "@sentry/nextjs/cloudflare";
// @ts-ignore `.open-next/worker.js` is generated at build time
import handler from "./.open-next/worker.js";
// This code does not exist during linting, using eslint disable the linting error
// Re-export the Durable Objects your app uses, for example for the DO Queue and DO Tag Cache of OpenNext
// @ts-ignore `.open-next/worker.js` is generated at build time
export { DOQueueHandler, DOShardedTagCache } from "./.open-next/worker.js";
export default Sentry.withSentry(
  () => ({
    dsn: "https://e06b5ee46869f0edc0d53ada0d815f8c@o4512690927042560.ingest.us.sentry.io/4512690942836736",
    // Enables Tracing.
    tracesSampleRate: 1.0,
  }),
  handler,
);