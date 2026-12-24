import type { MetadataRoute } from "next";

import { fetchQuery } from "convex/nextjs";
import { api } from "@/convex/_generated/api";

const base = process.env.NEXT_PUBLIC_SITE_URL!


// This sitemap is require to help search engine crawlers index your site more efficiently.

export default async function sitemap(): Promise<MetadataRoute.Sitemap>{
    const blogs = await fetchQuery(api.posts.getPosts,{
        // The params 
        paginationOpts: {
            numItems: 8, 
            // This stating starting from the top. 
            cursor: null
        }
    })


    return [
        {url: base},
        // This beneath is the endpoint you want to be index
        {url: `${base}/blogs`},
        ...blogs
        .filter((blog)=>blog.slug)
        .map((blog)=>({
        // It turns each blog post into a sitemap entry. .map() goes through the list and returns a new list, one object per post:
        // url is the post's full address. The backticks let you insert values, so ${base}/blog/${blog.slug} becomes https://nextnoob.polahjak.web.id/blog/cat-promoted-to-manager-after-ignoring-every-email.
        // lastModified tells Google when the page last changed. Convex stores _creationTime as milliseconds, and new Date() turns that into a date.
            url: `${base}/blog/${blog.slug}`,
            lastmodified: new Date(blog._creationTime)
        })),
    ]
}