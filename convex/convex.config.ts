// This the better auth with convex configuration 

import {defineApp} from 'convex/server'
import betterAuth from "@convex-dev/better-auth/convex.config"


// Convex Component 
import presence from '@convex-dev/presence/convex.config.js'
// Rate Limiter 
import rateLimiter from '@convex-dev/rate-limiter/convex.config.js'


const app = defineApp()
// Plugging in better auth with convex server
app.use(betterAuth)
// Plugging the presence component
app.use(presence)
// Plugin for rate limiter form convex component
app.use(rateLimiter)

export default app