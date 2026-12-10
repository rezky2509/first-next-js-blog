"use client"

import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
// Convex Component
import usePresence from "@convex-dev/presence/react"
import FacePile from "@convex-dev/presence/facepile"

interface iAppProps {
    // using posts id because in one room there can be multiple users and it can be send from the 
    // blog component 
    roomId: Id<"posts">,
    userId: string
}

const PostPresence = ({roomId, userId}:iAppProps) => {
    // Instantiated the hook
    const presenceState = usePresence(
        // first argument, the presence endpoint
        api.presence, 
        // Second argument room id,  
        roomId,
        // Third argument is the userId(currently loggedin user)
        // Since the blog post does not contained the loggedin user, 
        // please refer to the post server action to write the query to fetch the userId
        userId
    )

    if(!presenceState || presenceState.length ===0)return null 

  return (
    <div className="flex items-center gap-2">
        <p className="text-xs uppercase tracking-wide text-muted-foreground">Viewing now</p>
        <div className="text-black">
            {/* This is the default component for viewing the profile who is currently online stylign */}
            <FacePile 
            // The props required is the usePresence hook object
            presenceState={presenceState}
            />
        </div>
    </div>
  )
}

export default PostPresence
