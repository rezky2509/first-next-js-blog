// import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { api } from '@/convex/_generated/api'
import { fetchQuery } from 'convex/nextjs'

import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { Skeleton } from '@/components/ui/skeleton'
// import { cacheLife } from 'next/cache'
import { Metadata } from 'next'
import { connection } from 'next/server'
import { cacheLife } from 'next/cache'

// Caching
// export const dynamic = "auto"
// Four caching strategy 
// 'auto ' | 'force-dynamic' | 'error' | 'force-static'
// You can see it in action during build time
// https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config
// The major upgrade from nextjs 15 to 16, to enable caching, please refer to the next.config.ts
// add the cacheComponents: true


// Fetching data from convex 
// https://docs.convex.dev/functions/query-functions#calling-queries-from-clients


// This the static metadata 
export const metadata: Metadata = {
  title: 'Blogs',
  description:"Bad posts",
  category:"Web development",
  authors: [{name:"Rezky"}]
}

const BlogsPage = async() => {
    // Hover the data variable to view the return type
    // This is fetching data from the client side since we are using the 
    // hooks.Hence you need the use client syntax
    // const data = useQuery(api.posts.getPosts)

    // Approach 2, render from server component 
    // https://docs.convex.dev/client/nextjs/app-router/#server-rendering-ssr
    // In order to fetch the data from the server, the default variable need to be async function 
    // This will load the data from the server then the browser just need to load the data only. No 
    // fetching data
    // const data = await fetchQuery(api.posts.getPosts)

    // Approach 3, render from server component, and the reactive keep 
    // Preloadquery, you still load the data from the server, but you still regain or maintain the reactivity. Meaning that, any changes on the data that you loaded, it kept subscribin    const data = awaitg. 
    // Then you automatically, you need to use the usePreloadQuery hook, meaning it will do like SSE action

  return (
    <>
        <div className='py-12'>
            <div className='text-center pb-12'>
                <h1 className='text-4xl font-extrabold tracking-tight sm:text-5xl'>Our Blogs</h1>
                {/* muted-foreground like giving low opacity */}
                <p className='pt-4 max-w-2xl mx-auto text-muted-foreground'>Insights from our teams. Sort of.</p>
            </div>
            {/* This part of the component will be load later 
                if and only if it is ready
            */}
            <Suspense 
            // The fall is the html tag that will be render first if the data is not fully loaded or ready
                fallback={
                    // Load the inline function
                    <SkeletonLoading/>}
            >
                {/* This is the children component that will be loaded once it fully ready */}
                <LoadBlogList/>
            </Suspense>
        </div>
    </>
  )
}

// Suspense for loading the blogs data
// THis is granular control for nextjs streaming meaning you only want 
// to render the loading state for certain part of the html element
async function LoadBlogList(){
    // "use cache"

    // Immitating a slow loading 
    // await new Promise((resolve)=>setTimeout(resolve,1000))
    // "use cache"
    // When you using this "use cache", it will cache it but the data become 
    // stale because, you had not re-validate the cache. 
    // To prevent stale data, use the revalidate 
    // https://nextjs.org/docs/app/getting-started/revalidating
    // So, now you need to cacheLife function set to seconds, so every seconds, it 
    // revalidate the data 
    
    // This is time based revalidate data
    // cacheLife('minutes')    
    // You can refine the timing like below 
    // cacheLife({
    //   stale: 3600, // 1 hour until considered stale
    //   revalidate: 7200, // 2 hours until revalidated
    //   expire: 86400, // 1 day until expired
    // })
    await connection()
    // Updated
    const data = await fetchQuery(
        api.posts.getPosts,
        {
            // The params 
            paginationOpts: {
                numItems: 8, 
                // This stating starting from the top. 
                cursor: null
            }
        }
    )

    // Using pagination for infinite query 
    // but using usePaginateQuery only work on client component

    return (
        <>           
            <div className='grid gap-6'>
            {data?.map((blog) => (
                <Card key={blog._id} className='p-3'>
                <CardContent className='flex flex-col gap-4 p-0 sm:flex-row sm:items-start'>
                {/* aspect-[1200/630] locks the ratio of width to height at about 1.9 to 1. The square brackets let you use a custom value. At 240px wide, the box is 126px tall.
                w-full sets width: 100%, so the box fills the width of the card. Since the height follows from the ratio, it scales with it.
                shrink-0 sets flex-shrink: 0, which stops flexbox from squeezing the box when the text next to it needs room. */}
                    <div className='relative aspect-[1200/630] w-full shrink-0 overflow-hidden rounded-lg sm:w-60'>
                    <Image
                        src={blog.imageUrl ?? 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSADEvqxLj9Jo5KUgJU8__Rq9RrzgfA9CDfSg35aPlPmQ&s'}
                        alt={blog.title}
                        fill
                        sizes='(max-width: 640px) 100vw, 240px'
                        className='object-cover'
                    />
                    </div>

                    <div className='min-w-0 flex-1'>
                    {/* <Link href={`/blog/${blog._id}`}> */}
                    {/* Using slug */}
                        <Link href={`/blog/${blog.slug}`}>     
                        <h2 className='line-clamp-3 text-xl font-bold text-primary transition-transform duration-200 group-hover/card:translate-x-2'>
                        {blog.title}
                        </h2>
                        <p className='line-clamp-3 text-sm text-muted-foreground'>
                        {blog.body.slice(0, 100)}...
                        </p>
                    </Link>
                    </div>
                </CardContent>
                </Card>
            ))}
            </div>
        </>
    )

}

function SkeletonLoading(){
    return (
        <div className='grid gap-6'>
            {/* Mimick to load 3 array of element */}
            {[...Array(2)].map((index,key)=>(
                // return as JSX
                <Card key={key} className="w-full max-w-xs rounded-md">
                    <CardContent className='flex items-center gap-5'>   
                               {/* tHE Image */}
                        <Skeleton className="aspect-video h-[200px] w-[200px] shrink-0" />
                        <div className='flex-1'>
                            <Skeleton className="h-6 w-full space-y-6" />
                            <Skeleton className="h-4 w/12 mt-2" />
                            <Skeleton className="h-4 w-4/5" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    )
}


export default BlogsPage

