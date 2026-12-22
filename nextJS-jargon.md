If there is security upgrade use this command (if no coding agent)
bun add next@latest react@latest react-dom@latest

A syntax of suppressHydrationWarning    
 silence hydration mismatch warnings when an element's text content or attributes inevitably differ between the server and the client
suppressHydrationWarning allows React to overwrite the DOM element without throwing an error.
So, it mute the warning because there is a mismatch in the DOM element. But using this syntax, it silent the warning AKA "I expect this specific difference, so let it happen in peace."

HYDRATION
To simplify, react will render the static HTML code and send the javascript code to the client. it is the process of "attaching" the javascript code. The javascript code that make the website interactive
Without hydration, the website will not be interactive

In order to use the theme of darkmode, you must implemented it within the root layout since it will accessible throughout the page. 
https://ui.shadcn.com/docs/dark-mode/next#wrap-your-root-layout

Hydration is where react take the previous version of HTML from the server and throw it into the javascript file. 
1. The Server (The Blueprint): Next.js builds the static structure of your website out of plain HTML text and sends it to the browser. The user can see the text and buttons instantly, but nothing works yet. The page is "frozen" or "dead."
2. The Client (The Magic): The browser downloads the JavaScript bundle.
3. Hydration (The Awakening): React walks through the existing HTML structure and attaches all the event listeners (like onClick functions).
Once hydration is complete, the dead HTML becomes a live, fully interactive web application.

Hydration is basically the process of React taking the previous version of HTML from the server and throwing it into the javascript file.
• The Server sends you the dry, hard noodles (Plain HTML). It takes up less space and travels fast.
• The Browser adds hot water (JavaScript).
• The noodles plump up, soften, and become ready to eat (Hydrated).

the JavaScript doesn't rebuild or recreate the HTML from scratch. Instead, React "reuses" the plain HTML already sitting on the screen and snaps the interactive JavaScript logic directly onto it.

Hydration in Next.js is the process where React attaches JavaScript event listeners and state to the static HTML sent from the server, making the page interactive.
Without hydration, a server-rendered page would look complete to the user, but buttons, forms, and interactive hooks like useState would not work


Server Component and Client Component
https://nextjs.org/docs/app/getting-started/server-and-client-components
Server component useful when you want to render the UI from your server to client. With client, you want any interactivty like button or hook you must use client component
By default, Next.js is server component. You need to add "use client" at the top of the file to make it a client component. Any react hooks must use client component.


Environment Variable 
If the naming scheme within the ENV file does not start with the letter NEXT, then it will on run as Server Component means that it only run on the server
While the ENV file that start with the letter NEXT, it will run as Client Component means that it will run on the client 


UseRouter 
https://nextjs.org/docs/app/api-reference/functions/use-router
Hook that "change route" inside CLIENT component 
When to use the useRouter hook 
Only use when you are writing within the function not on the JSX code
.push perform client side navigation

Server Action
Next.js able to mutate data from the server side
AKA running javascript code that run on the server not on the client 
https://nextjs.org/docs/app/guides/server-actions

Essentially Server Action is just a function that run on the server not on the clientlly, 
Usually, you want to access env value from the file, using server action is helpful
The great thing of server action, it can be called from component neither client component or server component
Server action is also a public endpoint 
Server action is pred to use when dealing with mutation datably 


Route Handlers 
https://nextjs.org/docs/app/getting-started/route-handlers
Allow to create custom handlers for specific route
Basically you are creating an endpoint but it is public endpoint
You need to create the file with naming convention of route.ts

Using the route handler
You need to use the fetch() method or the common api fetching by using the endpoint as the reference 
->baseURl/api/<yourendpoint>

RouteHandler Vs ServerAction
If you want the api to be acceessible publically, use routehandler or create the public endpoint 
If you want the api to be accesible internally, use the server action

Redirecting route from server action
https://nextjs.org/docs/app/api-reference/functions/redirect
This allow you to rediwithin the server action file not from the client component
ONLY USE REDIRECT() on server action not client component 

React basic 101 
When using client component, 
Next.js will initial pre-render all the static HTML on the server side then send it to the browser 
Then the browser load the pre-render the HTML and it will download all the javascript bundle in the background to fully hydrate the page bundle
Hydrate means that it will render all the STATIC HTML tags than it will attach all javascript code
Hydration (Runtime in the Browser). After Next.js sends pre-rendered, static HTML to the browser so the page loads quickly, the browser downloads those JavaScript bun React then attaches the necessary event handlers and client-side logic to that existing HTML.
Think of bundling as packing the toolbox, and hydration as using the tools once they arrive at the user's device.

Next.JS Image Component
Using the Image component optimize the loading
https://nextjs.org/docs/app/getting-started/images
Next.js does not know the size resolution of the image that why 
you need to add the widht and height props
Since next.js optimize the image on the server, nextjs does not any 
other domain to be optimize automatically. Meaning that, only based domain that is registered within the next.js config can be whitelist
https://nextjs.org/docs/app/getting-started/images#remote-images
For example, if you store your image on AWS S3 bucket, then you need to register the domain or whitelist them.
By default, the image load lazily so that nextjs can optimize the image and compress it to smaller size. 

Next.JS Streaming
https://nextjs.org/docs/app/guides/streaming
Instead of waiting parts of dynamic such as an image or data that require long time to wait, the server will send some parts of dynamic route to the client as soon as they are ready
Streaming is like showing a skeleton
So, during the waiting, the skeleton will load first, then once the data is ready, the skeleton will removed, then it will load the data
But when using loading file, it will suspend the one component meaning, it will load the jsx code within the loading file then once it ready then it will load the children component. 
If you want to have granular control, use the Suspense component. Meaning that, you can have more control which loading or html tag that require streaming

Next.JS Caching 
https://nextjs.org/docs/app/getting-started/caching
Improve the speed and performance. 
Rendering Strategies 
Static Rendering -> Routes rendered are build time. (Usually that does not need data fetching) or re-validate the data
Dynamic Rendering -> routes are rendered at request time. When your route uses request specific information like cookies, headers or search params (Usually need data fetching). But using dynamic rendering it always fetch latest data
Next.JS is smart enough that it can automatically scan any page or route whether it require fetching or not to be consider as dynamic rendering
You can view which route will be rendered according when build the project. 
Dealing with dynamic route handling for specific route
With these approach, you can "manually" configure the rendering or caching strategies look here:
https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config
By default, the auto caching as much as possible without preventing any component from opting into dynamic behaviour. meaning that next.js will automatically do caching based on either there is a dynamic data or data fetching or not 

Re-validate Stale cache data
https://nextjs.org/docs/app/getting-started/revalidating
Two option,time based or on-demande revalidation
TIme based meaning that, you set the time interval how much time you need to (revalidate) the data
On-demand revalidation means you revalidate the data where every seconds count. So, whenever a new data or form submission is sent, you want instantly shown the sent data 

On-demandrevalidate path
Using the syntax revalidatePath() means you want to cache the stale data on the server action. You also can revalidate multiple path
You need to set-it on the server action.Meaning that, you are caching 
right before loading the page. 
Thats, means, nextjs will cache right away the data or page after you 
succesfully run specific business logic on the codes

Fetching props or params in client component and passing it
https://nextjs.org/docs/app/api-reference/functions/use-params
This hook let you read the route dynamic params on the current URL 

Meta Data
https://nextjs.org/docs/app/getting-started/metadata-and-og-images
Metadata is crucial for improving search engine optimization to be easily searchable from google's crawler
Two type metadata 
https://nextjs.org/docs/app/getting-started/metadata-and-og-images#static-metadata
Static: As the name mentioned, it is fixed.
https://nextjs.org/docs/app/getting-started/metadata-and-og-images#generated-metadata 
Dynamic: As the name mentioned, the metadata can change accordingly by following the page content

Protecting route (Use next.js middleware)
https://nextjs.org/docs/app/getting-started/proxy
Run certain code before request is completed. 
You can modify any incoming request than rewriting it
If let's say the user is not authenitcated, the client won't be able to interact with the nextjs server
Create the proxy.ts on the root folder
usually, proxy use for authentication 
Refer to : 
https://better-auth.com/docs/integrations/next#nextjs-16-proxy

If your page is most of it dynamic where the content placement is pretty much static, you can use the loading state
For example, on the blog file, The blog naming is static, but the list of the blog content is dynamic hence, you need to use the suspense streaming meaning, you need a dynamic suspense. Compared to nextjs loading or streaming where all content will be loading because all the content is need to be wait to be fetch because the content is dynamic not static. 

Cache Component
On the version of 16, it is enable by default
https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents
Combining static and dynamic rendering by using cache component
So, cache component, if the component (pages) does not need a network access (fetching data), the pages will be automatically added to static render. 
For example, if you are currently fetching the data, you can use the suspense to suspense give a loading skeleton to give optimistic data to show a loading status until the data fetching is ready, then it will load the data. 
By using cache or the "use cache", you actually can cache the result (if done caching previously) then it will immediately show the data without any fallback process so hence you can get the performance of a static shell without the delay of dynamic rendering because the cache had already cached your dynamic data. Please Note, the data may be stale, so you need to defined when to revalidate the data either minutes, hour etc
This is similar to Partial Pre-rendering
https://nextjs.org/docs/app/api-reference/config/next-config-js/partialPrefetching
The problem with partial pre-rendering(PPR), you do not have the flexibility to cached certain section of the component. Other word, you are unable to cached the dynamic section to improve the performance laoding
For example, on PPR for a page, certain amount of section can be static or dynamic, but the component can be slow to load because it need to wait. But, using the cached, you can load the static and dynamic component instantly because you had cached the data previously and you can set the stale data to revalidate how often you desire. 


How AI explains 
Partial Prerendering (PPR) is the rendering model. Next.js prerenders a static HTML shell that is served immediately, while dynamic content streams in when ready, so one route can mix static and dynamic content. 
nextjs

Cache Components is the feature and programming model you use to get there. It enables component- and function-level caching with the use cache directive, and it makes PPR the default behavior in the App Router. 
nextjs

PPR alone doesn't make dynamic data instant. The static shell loads instantly, but dynamic parts still stream in after it. Cached data becomes part of the static shell. Cached results become part of the static shell and may be included in a prefetch. That is how use cache makes more of your page instant. 
nextjs
Revalidation comes from the caching side. A cache directive gives a result a lifetime, which Next.js uses for time-based revalidation and rendering optimizations. For on-demand revalidation after a mutation, you use cacheTag with revalidation functions. 
nextjs
Everything is dynamic by default unless you cache it. With Cache Components, you choose what gets cached. Components that need fresh data on every request should not use use cache. You wrap those in <Suspense> so they stream in. 
nextjs
PPR is no longer a separate flag. In Next.js 16, cacheComponents was stabilized as a single top-level option that controls the ppr, useCache, and dynamicIO flags together


Working with inconsistent values 
https://nextjs.org/docs/app/getting-started/caching#working-with-runtime-apis\
https://nextjs.org/docs/app/getting-started/caching#random-values-and-timestamps
Function such as random and timestamps, may affect the cache component because of the inconsistency during pre-render. In order to solve this issue, you need to use the connection() (Promise) before each of the these random values need to be run. 
Because With Cache Components, Next.js tries to prerender everything at build time to build the static shell. connection() is how you tell it, "don't prerender this part, wait until a real request comes in."
For example, using Math.random during pre-render can result inconsistency once it baked into the shell of the pre-render. THis can breaks and produce different value each time it run. If this run at build time, the random ID and timestamp would be baked into the shell and served identically to every visitor. Meaning, you send to all the client the same value for each request but you require a unique value. Meaning, each user would not have a unique randomizer value. Because during pre-render, it baked on the shell. So Next.js doesn't let this slide silently. When it detects non-deterministic operations like Math.random(), Date.now(), new Date(), or crypto.randomUUID() during prerender, it throws an error asking you to make your intent explicit. 
The connection() mark the component to WAIT. Next.js skips it during prerender and renders it only when a user actually requests the page. The fallback goes into the static shell, and the real content streams in. Everything after the await is safe to be non-deterministic.
So meaning, if it detect the randomizer data generator like randomID(), it will skip, then run streams once the user receive the static shell. 
Non-deterministic values can work with Cache Components. What you can't do is let them be prerendered by accident. You have to choose what happens to them:
Stream them at request time. Call await connection() (or use cookies() / headers()), and wrap the component in <Suspense>. The value is generated fresh on each request and streams in after the shell.
Cache them. Put the value inside a use cache function. It runs once, the result is frozen and reused, and it refreshes according to cacheLife. This suits something like a timestamp you want to refresh hourly, not per visitor.

SIMPLIFY CACHE COMPONENT TERMS 
Non-deterministic (randomID()) code can't be silently prerendered into the static shell, because every visitor would get the same frozen value.
connection() is how you say "this must be different per request, so defer it and stream it in."
use cache is how you say "freezing this value is fine, and here's how often to refresh it."

Reading the url params on client server render
using the hook useSearch params, since the option 
BUT, you neeed to use the Suspense because 
NEXT JS unable to read the URL Params during pre-render
hence, it need to wait  that's why using uses suspense is required. 
// Can only read the useSarchparams AFTER RENDERED
// Prerendering happens during the production build, 
// before the browser loads the page.
// At that time, Next.js does not know the URLs query parameters, 
// such as ?token=abc.

For example, 
On the default component
  <!-- <div className='flex min-h-screen items-center justify-center px-4 py-6'>
  <!-- Just wrap the main component inside of it  -->
    <Suspense fallback={<Spinner className='animate-spin'/>}>
    {/* The Main content */}
      <ResetPasswordContent/>
    </Suspense> -->

Then create a jsx component INLINe 
functtion ResetPasswordContent {
  //then read the url params heree
    const searchParams = useSearchParams()
  const token = searchParams.get('token')
  const error = searchParams.get('error')
  
  then pass the params to another inline componetn 
  <!-- <Child token={token}> -->
}

NOT FOUND PAGE 
In Next.js App Router, metadata and generateMetadata can only be exported from Server Components — they are not supported in Client Components ("use client").