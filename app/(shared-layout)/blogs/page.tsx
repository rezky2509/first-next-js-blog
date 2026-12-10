import { buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardFooter,CardHeader } from '@/components/ui/card'
import { api } from '@/convex/_generated/api'
import { fetchQuery, preloadQuery } from 'convex/nextjs'
import { usePaginatedQuery, useQuery } from 'convex/react'

import Image from 'next/image'
import Link from 'next/link'
import { Suspense } from 'react'

import { Skeleton } from '@/components/ui/skeleton'
import { cacheLife } from 'next/cache'
import { toast } from 'sonner'
import { Separator } from '@base-ui/react/separator'
import { Metadata } from 'next'
import { connection } from 'next/server'
import { PaginationWithLinks } from '@/components/web/PaginationWithLinksProps'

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
    "use cache"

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
    cacheLife('seconds')    
    // You can refine the timing like below 
    // cacheLife({
    //   stale: 3600, // 1 hour until considered stale
    //   revalidate: 7200, // 2 hours until revalidated
    //   expire: 86400, // 1 day until expired
    // })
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
        <div className='grid gap-6 md:grid-cols-2 lg:grids-cols-3'>
                {data?.map((post)=>(
                    // <p >{post.title}</p>    
                    <Card key={post._id} className='rounded-md pt-0'>
                        <div className='h-48 w-full overflow-hidden relative'>
                            {/* Adding relative means that it should be relative to the div */}
                             {/* places an element relative to its normal starting spot in the document flow without affecting the layout of surrounding  */}
                            <Image
                                src={post.imageUrl ?? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSADEvqxLj9Jo5KUgJU8__Rq9RrzgfA9CDfSg35aPlPmQ&s"}
                                alt=''
                                // Width property is required but you can choose two option 
                                // either fixed widht or height or using the fill 
                                // The fill will automatically fill in the size of the parent tag
                                // width={500}
                                // height={800}
                                // fill props to ensure that it can fill the size of the card
                                fill
                                // tailwind css where it does not strecth or shrink
                                className='object-cover'
                            />
                        </div>
                        <CardContent>
                            <Link href={`/blog/${post._id}`}>
                                <h1 className='text-2xl font-bold text-primary'>{post.title}</h1>
                                {/* line-clamp-3 maximum number of line of p is 3 */}
                                <p className='text-muted-foreground line-clamp-3'>{post.body}</p>
                            </Link>
                        </CardContent>
                        <CardFooter>
                            <Link
                                className={buttonVariants(({
                                    className:'w-full rounded-xl'
                                }))}
                                href={`/blog/${post._id}`}
                            >Read More</Link>
                        </CardFooter>
                    </Card> 
                ))}
            </div>
            {/* <div className='flex items-center mt-10 mr-2'>
                <PaginationWithLinks page={1} totalCount={data.length} navigationMode="router" pageSize={2}/>
            </div> */}
        </>
    )

}

function SkeletonLoading(){
    return (
        <div className='grid gap-6 md:grid-cols-3 lg:grid-cols-3'>
            {/* Mimick to load 3 array of element */}
            {[...Array(3)].map((key,index)=>(
                // return as JSX
                <div key={index} className='flex flex-col space-y-3'>
                <Card className="w-full max-w-xs rounded-md">
                    <CardHeader>
                        <Skeleton className="aspect-video w-full" />
                    </CardHeader>
                    <CardContent>
                        <Skeleton className="h-4 w-1/2 text-center" />
                        <Separator/>
                        <Skeleton className="h-4 w-full" />
                    </CardContent>
                </Card>
                </div>
            ))}
        </div>
    )
}


export default BlogsPage

