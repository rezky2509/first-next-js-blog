import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";
// For cloudflare
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";


if (process.env.NODE_ENV !== "production") {
  initOpenNextCloudflareForDev();
}


const nextConfig: NextConfig = {
  /* config options here */
  // Disable temporarily. Due to worker unable to run cache component due to some reason.  
  cacheComponents: false,
  // Disable temporarily. Due to worker unable to run cache component due to some reason.  
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // https://nextjs.org/docs/app/getting-started/images#remote-images
  // Whitelist domain that store images or file
  images: {
      remotePatterns: [
        {
          hostname: 'encrypted-tbn0.gstatic.com',
          protocol:'https',
          port:''
        },
        {
          // This is the domain from the backend image 
          // or bucket storage
          hostname: "127.0.0.1",
          protocol:'http',
          port:'3210'
        },
        {
          // This is the production 
          hostname: "nextnoob.polahjak.web.id",
          protocol:'https',
          port:''
        },
        {
          // This is the production (this is for convex file storage)
          hostname: process.env.NEXT_PUBLIC_CONVEX_URL!.replace("https://",""),
          protocol:'https'
        }
      ],
      // Due to the object storage is store locally, need to add these setting
      // Please disable this when deployment
      dangerouslyAllowLocalIP: true
    },
};

export default withSentryConfig(nextConfig, {
  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/uploading/bundler-plugin-options/

  org: "rezky-55",

  project: "first-next-js-blog",

  // Only print logs for uploading source maps in CI
  silent: !process.env.CI,

  // For all available options, see:
  // https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

  // Upload a larger set of source maps for prettier stack traces (increases build time)
  widenClientFileUpload: true,

  // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
  // This can increase your server load as well as your hosting bill.
  // Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
  // side errors will fail.
  // tunnelRoute: "/monitoring",

  webpack: {
    // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
    // See the following for more information:
    // https://docs.sentry.io/product/crons/
    // https://vercel.com/docs/cron-jobs
    automaticVercelMonitors: true,

    // Tree-shaking options for reducing bundle size
    treeshake: {
      // Automatically tree-shake Sentry logger statements to reduce bundle size
      removeDebugLogging: true,
    },
  }
});
