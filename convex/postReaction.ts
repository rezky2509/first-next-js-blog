import { v } from "convex/values";
import { query } from "./_generated/server";


const ALLOWED_EMOJI = ['✌️','👩‍💻','😍','🔥']

export const getReactionByBlog = query({
    args:{
        blogId: v.id('postId')
    },
    handler: async(ctx,args)=>{
        
    }
})