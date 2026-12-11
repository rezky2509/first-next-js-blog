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
          hostname: "nextnoob.okayke.workers.dev",
          protocol:'https',
          port:''
        },
        {
          // This is the production 
          hostname: "chatty-caterpillar-312.convex.cloud",
          protocol:'https'
        },
        {
          // This is the production 
          hostname: "chatty-caterpillar-312.convex.site",
          protocol:'https'
        }

      ],
      // Due to the object storage is store locally, need to add these setting
      // Please disable this when deployment
      dangerouslyAllowLocalIP: true
    },
};

export default nextConfig;
