import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import CommentSection from "@/components/web/CommentSection"
import PostPresence from "@/components/web/PostPresence"
import { api } from "@/convex/_generated/api"
import { Id } from "@/convex/_generated/dataModel"
import { fetchAuthQuery } from "@/lib/auth-server"
import { fetchQuery, preloadQuery } from "convex/nextjs"
import { ArrowLeft } from "lucide-react"
import { Metadata } from "next"
// import { cacheLife } from "next/cache"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
// import { redirect } from "next/navigation"
import { connection } from "next/server"
import { Suspense } from "react"

// Destructure to acess the params key only of type BlogId
// https://nextjs.org/docs/app/getting-started/layouts-and-pages#creating-a-dynamic-segment
// export const instant = false
// Error: Route "/blog/[blogId]": Next.js encountered runtime data during prerendering.

// Defining the type of props from the params of the route
interface PostIDRouteProps {
  params: Promise<{
    // The type need to match with the args from convex 
    // definition
    // and it is as generic of type post
    // blogId:Id<'posts'>
    blogId: string
    // Due to the params is strictly type of ID of Convex,
    // if a random value entered, it will throw an error.
    // hence receive it first as raw string first
  }>
}
// interface BlogIdProps {
//     // With new NEXTjs 16, params now is a Promise
//     params:Promise<{
//         // REMINDER, THE FOLDER NAME WITH DYNAMIC ROUTE MUST BE THE SAME AS THE KEY FROM THE PARAMS
//         // Example : if the folder is [blogId], then the key must be blogId
//         blogId: string
//     }>
// }


// The Default return JSX s
// Since nextjs by default is server component and the cache set true ,
// when user request the url eq:user/1241,
// nextjs already know the params prop. That's why it does not need to be asynchronous. 
// During prerendering (build time): Next.js passes params as an unresolved Promise (because there is no URL yet).
// During runtime (request time): When a user visits /blog/abc123, Next.js passes a params Promise that resolves to { blogId: "abc123" } from the URL
const BlogDetailsPage = (
  {params}: PostIDRouteProps
) => {

  return (
    <>
    {/* <div>Hello from the blog details page</div>
    <p>The current blog is : {blogId}</p> */}
    <div className="max-w-3xl mx-auto py-7 px-4 animate-in fade-in 
    duration-500 relative">
      <Suspense 
      fallback={<LoadSkeleton/>}
      >
          <LoadPost params={params}/>
      </Suspense>
    </div>
    </>
  )
}

// https://nextjs.org/docs/app/getting-started/metadata-and-og-images#generated-metadata
// https://nextjs.org/docs/app/api-reference/functions/generate-metadata
// The Dynamic Metadata 
// It need to be async
// It must follow the strict naming convention
// this will call automatically because there is a naming called generateMetadata
export const generateMetadata = async(
  // Receive as props in order to fetch the post id
  // It need the post/blog id it need to get the id first 
  // then later we can fetch the data based on the post/blog id
  {params}:PostIDRouteProps
): Promise<Metadata> =>{
  // "use cache"
  await connection()
  const {blogId} = await params
  
  // // Look comment on the getCachedPost
  // since the it only show static, we can use the regular fetch query. 
  // Seems like, we have to check the id post on the backend side
  // const post = await fetchQuery(api.posts.getPostById,{postId: blogId})
  const post = await fetchQuery(api.posts.getPostBySlug,{postSlug: blogId})
  // The main reason it need to be cache because 
  // Convex call is uncached, that's why the meta data can be possibly empty
  if(!post){
    notFound()
    // return {
    //   // Press ctrl+spacebar to view recommended returnn 
    //     title: "Not found"
    // }
  }
  return {
    title:post.title,
    description: post.body,
    openGraph: {
      images: [
        {
          url: post.imageUrl!,
          width: 1200, height: 630 
        }
      ]
    }
  }
}

// In React, components always receive a props object as their first
// argument—not the individual prop value directly.
// params itself is treated as runtime data.
// Because BlogDetailsPage awaits params before returning JSX, Next.js hits runtime data outside <Suspense> and cannot prerender the page shell.
const LoadPost = async(
  {params}: PostIDRouteProps
) => {
      // Using destructure to fetch the key of blogid only
      // This need to be promise because it need to READ. If Passing, it does not require to be asynchronous
      // but, it require time to READ the params value
      // passing props can be done synchronous while reading the object or props params (from the url) need to be asynchronous
    const {blogId}  = await params

    // Check the params because it is type safe 
    // because, the id is not string, it is a special id from convex 

    // FIRST CHECK, 
    // CHECK THE ID IS VALID OR NOT 
    
    // Not hooks
    // Since this can take time, 
    // const post = await getCachedPost(blogId)

    // 1. Fetching the data from the server action using pre-load query
    // 2. Then, the server action will fetch the data and it will load it using the
    // usePreloadQuery
    // Passing the post id to ensure that it-preload the comment based on the post accordingly. 
    // Sames as goes before, since the cache component is enable,
    // The params run during runtime, so it need to cache it first. 
    // loaded, it will pass the preloaded comments to the CommentSection
    // const preloadedComments = await getCachedPreloadedComments(blogId)

    // Check post validity
    const post = await getCachedPost(blogId)
    if(post===null)return notFound()


    // Need to get the current loggedIn user // because the presence feature need the userId to track the online status
    // const token = await getToken()
    
    // We can optimized it by running as promise instead sequentially, 
    // Only run this if the post id from params is valid
    const [preloadedComments,userId] = await Promise.all([  
      getCachedPreloadedComments(post._id),
      //  await fetchQuery(api.presence.getUserId,{},{token})
      // You can use the latest fetchAuthQuery, so you dont'need manually to insert the token 
      // The token require because, it need to identify who is the current user
      await fetchAuthQuery(api.presence.getUserId)
    ])
    // Multi layout authorization 
    // if(!userId){
    //   return redirect('/auth/login')
    // }
    // if post is not valid, return not found
    
    // Two approach to cache this SSR,
    // using the Suspense for both the loading post and load comment
    // BlogDetailsPage stays synchronous and forwards the params Promise into <Sse>uspen
    // or using the promise.all method
  
    // LoadComments is an async Server Component
    // (just like LoadPost) that runs await params and await preloadQuery(...) inside its own <Suspense> boundary.s

  
  return (
  <>
        <Link className={buttonVariants(
          {variant:"outline",className:"mb-5 rounded-md"}
          )} href={'/blogs'}>
          <ArrowLeft className="size-4"/>
          Back to Blogs
        </Link>
        {/* When using image, you want to fill hence using the relative */}
        <div className="relative w-full h-[400px] mb-8 rounded-xl overflow-hidden shadow-sm">
          <Image 
          src={post.imageUrl ?? "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSADEvqxLj9Jo5KUgJU8__Rq9RrzgfA9CDfSg35aPlPmQ&s"}
          alt={post.title ?? "Post name"}
          fill
          className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="space-y-4 gap-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">{post.title}</h1>
          <div className="flex items-center gap-5">
            <p className="text-[15px]">Posted on: {
              new Date(post._creationTime).toLocaleDateString(undefined,{
                day: "numeric",
                month: "long",
                year: "numeric"
              })
            }
            </p>
            {/* Convex Presence Implementation */}
            {/* If the userId is undefined */}
              {userId &&<PostPresence 
              roomId={post._id}
              userId={userId}
              /> }
          </div>

          {/* TO load Reaction */}


          <Separator/>

          <p className="text-lg leading-relaxed text-foreground/90 whitespace-pre-wrap">{post.body}</p>
            <Separator className="my-8"/>
          {/* Passing the URL params */}
    
          {/* Implementing Suspense */}
          {/* This suspense tell nextjs that this is dynamic component */}
          {/* Only use Suspense when not cache this component */}
          {/* When using use cache, you can remove the suspense because, it being cached during pre-render */}
          <Suspense 
          fallback={<LoadSkeleton />}
          >{/* Load Comment */}
            <CommentSection preloadedComments={preloadedComments}/>
          </Suspense>
        </div>
  </>
  )
}

// During prerender, Next.js considers Math.random() unstable, because baking a random value into the static shell would freeze it for everyone.
// use cache solve this by run the query then store it during pre-render
// because, math.random() maybe on convex server function, next js consider as unstable during pre-render
// It was about Next not knowing whether to freeze the output
// There are two option to solve
// 1. Using cache, you actually fetch the data during runtime, then cached it. deliberately freeze the value and refresh it on a schedule. (cacheLife('hours'))
// Refer here https://nextjs.org/docs/app/api-reference/directives/use-cache
// You also can do the revalidation on-demand (if mutation occur) https://nextjs.org/docs/app/api-reference/directives/use-cache
// YOu can later add the cacheTag on the async function. So, once you added the tag, if any mutation happen on your server action that contained the tag, this code will revalidate by itself. 
// Look here https://nextjs.org/docs/app/api-reference/directives/use-cache
// 2. using await connection(), during pre-render, this will skip told server do not render it, once it actually arrive at the client, then run this code. 
// if a value is uncontrolled, you must either defer it to request time or explicitly cache it. It can't be prerendered by acciden
// BUT YOU NEED THE SUSPENSE BOUNDARY to let know this component is dynamic, so it will not prerender the data 
// async function getCachedPost(blogId: Id<'posts'>) {
async function getCachedPost(blogId: string) {
  // Params receive as string first.
  // if the post/blog id is valid, then pas it as blog id
  // "use cache"
  // Revalidate the stale cache (if time based revalidation)
  // cacheLife('hours')
  // Revalidate data on-demand (when mutation ocure)
  // Use the cacheTag, once the tag is unique, on every server action that containing the same cacheTag, the data will be revalidate again. 
  // cacheTag('post'). But remeber, you need to add the use server syntax and cachetag on your server action file
  // Then on your server action use the syntax updateTag('uniquetag') . The string must be similar to your server component/client
  await connection()
  // this is using the id of the post
  // return await fetchQuery(api.posts.getPostById, { postId: blogId })
  // this is using the slug
  return await fetchQuery(api.posts.getPostBySlug, { postSlug: blogId })

}

// Why Math.random can cause unstable during pre-render and causes hydration issue 
// During hydration, React checks whether the HTML generated on the server matches 
// what the client render produces. Any value that changes between those two 
// runs—even a simple Math.random() call—triggers a mismatch because 
// React expects consistency, not "harder" work.

// Look comment on the getCachedPost
// Due to the nature that the blog id (a convex id) can be varies, received it as string 
// async function getCachedPreloadedComments(blogId: Id<'posts'>) {
async function getCachedPreloadedComments(blogId: Id<'posts'>) {
  // "use cache"
  // Always refresh stale data every seconds/hours since comments kept changing
  // cacheLife("minutes")
  await connection()
  return await preloadQuery(api.comments.getCommentsbyPostById, { postId:blogId })
}


const LoadSkeleton = ()=> {
  return (
    <>  
    <div className="animate fade-in mt-2">
          <Skeleton className="aspect-video w-full rounded-xl" />
          <div className="mt-2 ">
            {/* You need to defined the height. By default
            skeleton does not had a default value of height */}
            <Skeleton className="mt-10 h-10 w-1/2 rounded-xl"/>
            <Skeleton className="mt-3 h-5 w-1/2 rounded-xl"/>
          </div>
    </div>
    </>
  )
}

export default BlogDetailsPage