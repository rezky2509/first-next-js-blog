// This the better auth configuration
// Export this as getAuthConfigProvider component
import {getAuthConfigProvider} from '@convex-dev/better-auth/auth-config'
import type { AuthConfig } from 'convex/server'

export default {
    providers: [getAuthConfigProvider()],
} satisfies AuthConfig