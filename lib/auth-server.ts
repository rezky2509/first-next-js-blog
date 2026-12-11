// Setting the helper function for server side rendering and server function and route handlers
// Basically, how it will handle the API endpoint with the backend and better auth authentication endpoints


// This will help to fetch the token
import { convexBetterAuthNextJs } from "@convex-dev/better-auth/nextjs";

// This the endpoint definition
export const {
  handler,
  preloadAuthQuery,
  isAuthenticated,
  getToken,
  fetchAuthQuery,
  // This function had automatically handle the token
  fetchAuthMutation,
  fetchAuthAction,
} = convexBetterAuthNextJs({
  convexUrl: process.env.NEXT_PUBLIC_CONVEX_URL!,
  convexSiteUrl: process.env.NEXT_PUBLIC_CONVEX_SITE_URL!,
  // Optional, defaults to "/api/auth"
  // PLEASE CHANGE THIS BASE PATH
  basePath: "/api/auth",
});


console.log(`Reading the environment variable ${process.env.NEXT_PUBLIC_CONVEX_SITE_URL}`)