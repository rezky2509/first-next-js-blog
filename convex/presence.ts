import { mutation, query } from "./_generated/server";
import { components } from "./_generated/api";
import { ConvexError, v } from "convex/values";
import { Presence } from "@convex-dev/presence";
import { authComponent } from "./auth";

export const presence = new Presence(components.presence);

// This represent who is ALIVE in a room
export const heartbeat = mutation({
  args: {
    roomId: v.string(),
    userId: v.string(),
    sessionId: v.string(),
    interval: v.number(),
  },
  handler: async (ctx, { roomId, userId, sessionId, interval }) => {
    // TODO: Add your auth checks here.
    // Pre-check if the user that is viewing is authenticated or not e
    const user = await authComponent.safeGetAuthUser(ctx)
    if(!user || user._id!== userId) {
      throw new ConvexError("You are not authorized to perform this action");
    }
    return await presence.heartbeat(ctx, roomId, userId, sessionId, interval);
  },
});

// This to listout all the user that is presence within the room
export const list = query({
  args: { roomToken: v.string() },
  // The ctx is the context where it store the JWT Token
  handler: async (ctx, { roomToken }) => {
    // Avoid adding per-user reads so all subscriptions can share same cache.
    const entries =  await presence.list(ctx, roomToken);

    return await Promise.all(
      entries.map(async(entry)=>{
        // this is to fetch the username
        const user = await authComponent.getAnyUserById(ctx,entry.userId)
        if(!user){
          // Return only the existing user
          return entry
        }
        // if user exist
        // return everything 
        return {
          ...entry,
          name: user.name
        }

      }))
  },
});

// Explicitlly to disconnet to room 
export const disconnect = mutation({
  args: { sessionToken: v.string() },
  handler: async (ctx, { sessionToken }) => {
    // Can't check auth here because it's called over http from sendBeacon.
    return await presence.disconnect(ctx, sessionToken);
  },
});

// Fetching the loggedIn UserId
export const getUserId = query({
  args:{},
  handler: async(ctx)=>{
    // It uses authComponent because we want to FETCh something
    // differe to authClient where we want to something to serversend 
    const user = await authComponent.safeGetAuthUser(ctx)
    // authClient is for the browser (Next.js Client Components),
    // authComponent is for the backend (Convex server functions).
    return user?._id
  }
})