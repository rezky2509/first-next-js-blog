// Convex Rate Limit Implementation

import {RateLimiter, MINUTE, HOUR} from '@convex-dev/rate-limiter'
import { components } from './_generated/api'


export const rateLimiter = new RateLimiter(components.rateLimiter,{
    // Set Max 3 Emails for one Hour
    // Once set, implement on the services that you want 
    // and RUN this field first
    emailVerification: {
        kind: 'fixed window',
        rate: 3,
        period: HOUR
    }
})