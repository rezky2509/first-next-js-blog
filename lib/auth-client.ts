// This is where the better auth client instance will interact with the server. 

import {createAuthClient} from 'better-auth/react'
import {convexClient} from '@convex-dev/better-auth/client/plugins'

export const authClient = createAuthClient({
    // This how the nextjs communicate with the convex and better auth
    // and how it will communicate with the endpoint
    plugins:[convexClient()]
})