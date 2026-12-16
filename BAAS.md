Convex is BAAS similar to Supabase. 
https://docs.convex.dev/quickstart/nextjs

It is recommended to start on local development first not on cloud. 

Alway run 
bunx convex deploy
This is to ensure the function that you newly written is push to the cloud 

To run, use bunx convex dex 
This to run the BAAS 
Since you are running in local development or deplyoment, use this cli 
bunx convex dashboard. 

So you need two cli running 
Please check the url given within the terminal

This will run the development server
Then, the terminal will give the localhost:3000 for the convex dashboard

use http://localhost:3210 to run the backend 
use http://localhost:6790 to run the dashboard

Convex does support bun runtime

The convex folder, is where the backend files and server run. 
Once you created the based database from json, it will create the schema automatically for you. 

Once you had defined the convex client provider, you need to wrap it up within the children and inside the root layout. 


Integrating Convex with Better Auth (Select the front end framework you desire)
https://labs.convex.dev/better-auth/framework-guides/next

If you want to deploy it to convex, make sure to update the site URL 
bunx convex env set SITE_URL http://(domain go here)


Getting the session 
https://labs.convex.dev/better-auth/basic-usage/authorization
useConvexAuth() use this hook instead when you dealing with convex and better auth. 
This ensure convex check the token first then after that better auth will validate the token

You can use the component based convex but it does not give full control
      <Unauthenticated>Logged out</Unauthenticated>
      <Authenticated>Logged in</Authenticated>
      <AuthLoading>Loading...</AuthLoading>
If you want to logout, use the better auth authClient hook 


Creating the schema
https://docs.convex.dev/database/schemas
This is where you want to define the database

Convex will auto generate the ID for each table. Similar to MongoDB

Create the mutation (business logic) within the convex folder name it 
(table name with s).ts
In Convex, all of the business logic is done on the function and called as Mutation. Where it is doing CRUD action
https://docs.convex.dev/functions/mutation-functions


Getting the data
https://docs.convex.dev/functions/mutation-functions
Using the mutation function to do get request 

Running Server Rendering on Next.js
https://docs.convex.dev/client/nextjs/app-router/server-rendering
If you want to run mutation on Next.js server action, means that you want to hide your actual endpoint, using as below: 
https://docs.convex.dev/client/nextjs/app-router/server-rendering#server-actions-and-route-handlers
What it does, you can run convex on server action to fetch data or to do mutation
Using the fetchQuery,fetchMutation and fetchAction
Mutation to insert data, query to get data
When you using fetch function, you need to handle the authentication yourself.
What it meant that, the token are currently stored on the browser. 
Look: 
https://labs.convex.dev/better-auth/framework-guides/next#using-better-auth-in-server-code
Then on the mutation query, you need to pass the JWT token taken from the auth-server 
https://labs.convex.dev/better-auth/framework-guides/next#configure-nextjs-server-utilities
On folder lib/auth-server, PLEASE CHANGE THE BASE URL TO : /api/auth
this the default path from better auth
Convex had builtin Use fetchAuthMutation, 
This server function was builtin from convex and better so you do not need to manually fetch the token 
convexBetterAuthNextJs already exports fetchAuthMutation from your @/lib/auth-server. It automatically retrieves the token from the request cookies, caches it, passes it to Convex, and handles token refresh if needed.

Queries
https://docs.convex.dev/functions/query-functions
Queries are fetching data. 

Fetching data from client component. 
Using the useQuery Hook 
https://docs.convex.dev/functions/query-functions#calling-queries-from-clients


Loading data from client or server 
With convex and next.js, you can load data from the server component or client
With client, you can use the useQuery hook. But it will render from the client or load the data from the client. You do not get that instant load. 
With server, you can use two option. FetchQuery or PreloadQuery 
Fetch Query you will load the data from the server. 
Preloadquery, you still load the data from the server, but you still regain or maintain the reactivity. Meaning that, any changes on the data that you loaded, it kept subscribing. 

Uploading File Storage
https://docs.convex.dev/file-storage/overview
You can have several option
https://docs.convex.dev/file-storage/upload-files
This upload directly to the convex BAAS by using provided URL
So how it work is that, convex will provide the generated URL then client will send it as POST request containing the provided URL and receive it as storage id
Then convex will store the storage ID on the database 
Then the client will upload directly to the provided url ID to the storage bucket 

Fetching the File Storage
https://docs.convex.dev/file-storage/serve-files
The file that store in the convex get be get by generatring a URL that is pointing the to uploaded file

Reactive Data by Default
// By default, Convex is reactive meaning,
// it update the data immediately when new record is being inserted
Just using the useQuery hook, will you get fresh data 
So you dont need to re-validate data, use cache or event setting SSE, convex already provided it.
So, whenever every client using the convex query hook, 
they will automatically listen to any data changes that occured. Kinda similar concept to SSE. So, generally it all client that is using the endpoint is subsribing to the data

Using the query to fetch the data from the server side(Server action)
Using the fetchQuery (Convex is not reactive)
To solve this, you can use the pre-loadQuery. So this means that, everytime there is a new data, the data is pre-loaded and re-fetch back. 
Then on the client component, you can use the usePreloadQuery to fetch the data from the server action
https://docs.convex.dev/client/nextjs/app-router/server-rendering#preloading-data-for-client-components
So, by using this, you can still achieve the reactivity but maintaining the server action where the data is called from your frontend and protecting the route

The reactivity cost, 
Since the subscribing method convex is by default, you can only view and see it in action for those who is registered

Improving the performance 
Instead running it by block, it kicks off all the tasks at the exact same time and waits for all of them to finish in the background.
So how it works, it starts all async code together
It just like placing three different food orders at a restaurant counter at once, rather than ordering one, waiting for it to be cooked, and then ordering the next.

await Promise.all([
      asynchronouse code 1,
      asynchronouse code 2
])
or using Promise.settled()


How does the convex run realtime by default
https://docs.convex.dev/realtime
https://docs.convex.dev/understanding/overview


Getting online status realtime that viewing the 
https://docs.convex.dev/components/overview
Components
Convex component is is a toolkit where an out-of the box where you just need to install and use feature such as realtime tracking, authentication, and etc One of them is presence. Besides that, convex component is completely isolated meaning they did not able to read your database unless what data is you are exposing to it. 
https://www.convex.dev/components/presence
Presence is convex component  it will detect the status of the users. It will detect when the users are online, offline, or not
NOTE: After creating the presence.ts, you need to run the convex dev server becuase it require to download certain dependencies to work. 

Implementing Global Search (Full Text Search)
https://docs.convex.dev/search/overview
https://docs.convex.dev/search/text-search
Differentiate with normal search, full text search useful to saarch message that contain certain words
To do this, you need to do 
1. Indexing
2. Run a search query
You need to modify the table "schema" for index within for each table. 
Please refer at the convex schema definition


