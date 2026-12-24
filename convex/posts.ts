// This is where you write the business logic
// AKA this is the server function
// https://docs.convex.dev/functions/overview
// https://docs.convex.dev/functions/mutation-functions

import { mutation, MutationCtx, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { authComponent } from "./auth";
import { paginationOptsValidator } from "convex/server";
import { Doc } from "./_generated/dataModel";

// Create a new task with the given text
// This is what we call server function. What data you want to 
// Most CRUD operation can be done here
export const createPost = mutation({
    // Mutation is just like CRUD operation
  args: { 
    // This is what the arguments that is received from the client
    title: v.string(),
    body: v.string(),
    // Here we perform type checking
    imageStorageId: v.id("_storage")
},
  // ctx is the context (database, auth, etc.)
  // args is the arguments passed to the functions
  handler: async (ctx, args) => {

    // Ensuring the authenticated user only 
    const user = await authComponent.safeGetAuthUser(ctx)
    // ctx is receiven the header
    // This will fetch the current user or no user

    // Re401 if no userturn 
    if(!user){
        throw new ConvexError('Not Authenticated')
    }

    // The args is what you received from the client
    // Name the table name with s on the insert "tableNamewithS"
    // This is what business logic you want to perform
    const blogArticle = await ctx.db.insert("posts", 
        { 
            title: args.title,
            body: args.body,
            authorId: user._id,
            imageStorageId: args.imageStorageId,
            slug:args.title
            .toLocaleLowerCase()
            .trim()
            .replaceAll(/[^a-z0-9\s-]/g, '')  //remove symbols
            .replaceAll(/[\s-]+/g, '-') //remove spaces or hypns to become one hypens
            .replaceAll(/^-|-$/g, '')  // remove leading or trailing hypen
            .toString()
        }
    );
    return blogArticle;
  },
});

// Query to fetch data
// https://docs.convex.dev/functions/query-functions
// const defaultPagination = 
// NOT IN USE
export const getPosts = query({
  args:{
    // the client should later pass the value as an arguments
    // pagination opts An object containing the number of items to load and the cursor to start at
    // This just check the typesafety
    // only receive the type paginationOptsValidator
    paginationOpts: paginationOptsValidator
  },
  // The params receive the context to called from the database
  handler: async (ctx,args)=>{
    // This will return as an array
    const posts = await ctx.db
    .query('posts')
    .order('desc')
    .paginate(args.paginationOpts)
    // .collect()
    // Fetching the image url 
    return await Promise.all(
      // The type of paginate as such 
      // { page: T[], isDone:boolean, continueCursor: string
      // }
      posts.page.map(async(post:Doc<'posts'>)=>{
        // So what this does is, 
        // it check if the post image is not null
        // fetch it from the getUrl(Convex Function) based on the post.imagestroageID
        // if it is still null then return as null
        const resolvedImageUrl = post.imageStorageId !== undefined ? await ctx.storage.getUrl(post.imageStorageId) : null

        return {
          // Return everything
          // every post with each url and image content
          ...post,
          // Why image url ?
          // Because on the posts table, 
          // THe image ID is only storing the id not the complete urls
          imageUrl: resolvedImageUrl
        }
      })
    )
  }
})

// Generating the pre-signed URL for object storage
export const generateImageUploadUrl = mutation({
  args: {},
  handler:async(ctx)=>{
    const authenticated = await authenticateUser(ctx)
    if(authenticated){
      return await ctx.storage.generateUploadUrl()
    }
  }
})


// To Authenticate user. Preventing Boilerplate code
async function authenticateUser(ctx: MutationCtx) {
  // Ensuring the user is authenticated
  // Ensuring the authenticated user only 
  const user = await authComponent.safeGetAuthUser(ctx)
  if(!user){
      // ctx is receiven the header
    // This will fetch the current user or no user
    // Re401 if no userturn 
    throw new ConvexError('Not Authenticated')
  }
  return true
}

// Get Individual Post by ID 

export const getPostById = query({
  args:{
    // Receive the ID
    // refer from the post table
    // Due to this value is from url params, 
    // need to receive as string. 
    postId: v.string()
    // postId: v.id('posts')
  },
  handler: async(ctx,args)=>{

    // check the postId validity
    // Only return null value
    // // string in → ID out (or null if the string isn't a valid ID)
    // if valid, it will return the original id that is receive as argument 
    const postId = ctx.db.normalizeId("posts",args.postId)
    if(postId === null){
      // throw new ConvexError('Post ID is not valid')
      return null
    }
    // args is from the id
    const post = await ctx.db.get(postId)
    // this post can be null if postid is not found

    if(!post){
      return null
    }

    // Generate imageUrl
    const resolvedImageUrl = 
    post?.imageStorageId !== undefined ? 
    await ctx.storage.getUrl(post.imageStorageId) : 
    null

    return {
      ...post,
      imageUrl: resolvedImageUrl     
    }
  }
})
export const getPostBySlug = query({
  args:{
    // Receive the ID
    // refer from the post table
    // Due to this value is from url params, 
    // need to receive as string. 
    postSlug: v.string()
    // postId: v.id('posts')
  },
  handler: async(ctx,args)=>{


    // Specify posts table
    // return unique because it need to return as one single resutl
    const post = await ctx.db.query('posts').withIndex('by_slug',(q)=>q.eq("slug",args.postSlug)).unique()
    // this post can be null if postid is not found
    // console.log(post)
    if(!post){
      return null
    }


    // Generate imageUrl
    const resolvedImageUrl = 
    post?.imageStorageId !== undefined ? 
    await ctx.storage.getUrl(post.imageStorageId) : 
    null

    return {
      ...post,
      imageUrl: resolvedImageUrl     
    }
  }
})
interface searchREsultsType{
  _id: string,
  title: string,
  body: string
}

// Performing full text search on the Posts Table
export const searchPosts = query({
  args:{
    // This is what the user typed
    term: v.string(),
    // Number of search result that user desire
    limit: v.number()
  },
  handler: async(ctx,args)=>{
    const limit = args.limit
    const results: searchREsultsType[]  = []
    // built-in object that stores a collection of unique values 
    // of any data type—meaning no duplicates are allowed
    const seen = new Set()

    // The docs is what the result
    // add the item to the array
    // It's like a function to push the result to the result variable
    // This is act as a helper function
    // preventing duplicate result
    const pushDocs = async(docs:Array<Doc<'posts'>>)=>{
      for(const doc of docs){
        if(seen.has(doc._id)) continue;
        seen.add(doc._id)
        results.push({
          _id: doc._id,
          title: doc.title,
          body: doc.body
        });
        if(results.length>=limit)break;
      }
    };

    const titleMatches = await ctx.db
    .query('posts')
    .withSearchIndex("search_title",
      (q)=>q.search('title',args.term))
    .take(limit)

    await pushDocs(titleMatches)

    if(results.length<limit){
      const bodyMatches = await ctx.db
      .query("posts")
      .withSearchIndex('search_body',(q)=>q.search('body',args.term))
      .take(limit)

      await pushDocs(bodyMatches)
    }

    return results
  }
})

