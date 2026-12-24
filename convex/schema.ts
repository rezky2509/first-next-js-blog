// This is where you defined your database schema
// https://docs.convex.dev/database/schemas

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema ({
    // This is the table
    posts: defineTable({
        // Inside here is the lists of field
        // usinng V or Validator builtin convex values
        // v.string() (Similar to zod validator)
        title: v.string(),
        body: v.string(),
        authorId: v.string(),
        // This field or column will store the ID of the image 
        // The reasoning is because, it need to be unique prevent clashes
        // You can make optional for the field. 
        // That means, the column can be empty
        imageStorageId: v.optional(v.id('_storage')),
        // This search index name must be unique
        slug: v.string()
    }).searchIndex("search_title",{
        // This is the field which will be indexed for full text search.
        searchField:"title"     
    }).searchIndex("search_body",{
        // This is the field which will be indexed for full text search.
        searchField:"body"
    }).index("by_slug",['slug']),

    comments: defineTable({
        // kinda similar to a foreign key to the post table
        postId: v.id('posts'),
        authorId: v.string(),
        authorName: v.string(),
        body: v.string()
    }),

    postReaction: defineTable({
        blogId: v.id('posts'),
        emoji: v.string(),
        count: v.number(),
        authorId: v.id('user')
    })    
    // look value by blogId and sorted it
    .index("by_blog", ["blogId"])
    // look value by userid and blogid
    // sort the entry from blog id then the authorId
    .index("by_blog_user", ["blogId", "authorId"])
    // Index as it's name filter to speed up the document queries 
    // the .index, the first params is what name that you want to search. 
    // it must be unique (aka the index name)
    // then the second param is the field you want to search later
    // so, every ]
    // Use .index() when your app knows the exact value to look up

})