// So this is a client component, 
// Where the convex component will automatically fetch the data from the backend. 
// THis is the react component that will interact with other component.
// Where the convex client will automatically fetch the data from the backend. 

// This code is pure convex only without any authentication 
// "use client";

// import { ConvexProvider, ConvexReactClient } from "convex/react";
// import { ReactNode } from "react";

// const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!);

// export function ConvexClientProvider({ children }: { children: ReactNode }) {
//   return <ConvexProvider client={convex}>{children}</ConvexProvider>;
// }



'use client'
import React, { ReactNode, ComponentProps } from "react"
import { ConvexReactClient } from "convex/react"
// Thiis is the better auth configuration
import {authClient} from '@/lib/auth-client'
// This is the auth provider component for convex that will be used to wrap the application
import {ConvexBetterAuthProvider} from '@convex-dev/better-auth/react'

const convex = new ConvexReactClient(process.env.NEXT_PUBLIC_CONVEX_URL!,{
  expectAuth: true
  // Require to be authenticated then the data will automatically fetching
})

type ProviderAuthClient = ComponentProps<typeof ConvexBetterAuthProvider>["authClient"]

export function ConvexClientProvider({children, initialToken}:{children: ReactNode, initialToken?: string | null}) {
  return (
    <ConvexBetterAuthProvider
      client={convex}
      // Due to generic type changes introduced in newer versions of better-auth, passing that shape as a generic argument causes TypeScript linting error
      authClient={authClient as unknown as ProviderAuthClient}
      initialToken={initialToken}
    >
      {children}
    </ConvexBetterAuthProvider>
  )
}