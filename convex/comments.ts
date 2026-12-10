import { ConvexError, v } from "convex/values"
import { mutation, query } from "./_generated/server"
import { authComponent } from "./auth"

export const createComment = mutation({
    args:{
        // The payload
        body:v.string(),
        postId: v.id("posts"),

    },
    handler:async(ctx,args)=>{
        // Ensuring the authenticated user only 
        const user = await authComponent.safeGetAuthUser(ctx)
        // ctx is receiven the header
        // This will fetch the current user or no user
    
        // Re401 if no userturn 
        if(!user){
            throw new ConvexError('Not Authenticated')
        }
        return await ctx.db.insert('comments',{
            postId: args.postId,
            body: args.body,
            // the author id is the one who write the comment
            authorId: user._id,
            // the author name is the logged in user name
            authorName: user.name
        })
    }
})


export const getCommentsbyPostById = query({
    args:{
        // get the post ID from the sent URL param of the blog
        // why post ? 
        // because, it should refer to the primary key 
        // of the post ID from the post table
        postId: v.id("posts")
    },
    handler: async(ctx,args)=>{
        // Fetch data from comment table
        const data = await ctx.db
        .query("comments")
        .filter(
            // this is like an equal sql statment
            // = POSTID = ARGS
            // q.field defined the build-in filter such as 
            // SQL like, equal, and, greater than etc
            // args is the argument that is received from the params 
            (q)=>q.eq(q.field("postId"),args.postId)
        )
        .order('desc')
        .collect()
        return data
    }
})