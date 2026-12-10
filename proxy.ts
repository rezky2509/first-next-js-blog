import { NextRequest, NextResponse } from "next/server";
import {getSessionCookie} from 'better-auth/cookies'

export async function proxy(request: NextRequest){
    // Fetch the request and the cookies from the client
    const sessionCookie = getSessionCookie(request)

    // this is not secure 
    /// This is the recommended approach to optimistically redirect users
    // We recommend handling auth checks in each page/route/ 
    // You have to do is Multi layout authorization
    // 1. You must validate the user session in the proxy or from the page or route
    // Remember always validate the user session for every protected route. 
    // 2. You also must validate the user session in the server function(convex backend)
    // One of the reason is because, if one of the layer fail, there is a fail safe for example, 
    // on proxy, you forgot to add the matcher protected route but on the 
    // route, you did check the user session, this can safe the origin server. 
    if(!sessionCookie){
        // Redirect back to the route defined
        return NextResponse.redirect(new URL('/auth/login',request.url))
    }
    // Always do it on both ends, check on the route and on the proxy.

    // Redirect to the nextjs server if user is authenticated to the origin server
    return NextResponse.next()
}

export const config = {
    // This are the protected route 
    // user need to be authenticated
    matcher: ['/create','/blogs']
}