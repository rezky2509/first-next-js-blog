import { ConvexError, v } from "convex/values"
import { mutation, query } from "./_generated/server"
import { authComponent } from "./auth"

export const createComment = mutation({
    args:{
        // The payload
        body:v.string(),
        // postId: v.id("posts"),
        // It is actually slug
        postId: v.string()     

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

        // Get the Post ID based on slug 
        const post =
        await ctx.db.query("posts").
        withIndex('by_slug',(q)=>q.eq("slug",args.postId)).
        unique() 
        //unique only return on value
        
        if(!post){
            throw new ConvexError('Post not found')
        }

        return await ctx.db.insert('comments',{
            postId: post._id,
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

        // Check the postID
        const isIdValid =  ctx.db.normalizeId('posts',args.postId)
        if(isIdValid === null){
            throw new ConvexError('Post ID is not valid')
        }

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


export const deleteCommentsbyPostIdAndUserId = mutation({
    args:{
        // We only need the comment ID
        authorId: v.string(),
        _id: v.id("comments")
    },  
    handler: async(ctx,args)=>{

        // Read the current logged in user 
        // TO prevent spoofing or random user deleting other people's comment
        const user = await authComponent.safeGetAuthUser(ctx)

        if(!user){
            throw new ConvexError('Not Authenticated to do so')
        }

        if(args.authorId != user._id){
            throw new ConvexError('You are not allowed to delete others comments')
        }

        const comment = await ctx.db.query('comments')
        .filter(
            (q)=>
                // The first params must match from the column
                // Second param from arguments
                q.eq(q.field('_id'),args._id)
        ).collect()

        if(!comment){
            throw new ConvexError('Comment not found')
        }

        await ctx.db.delete(args._id)
    }
})