In NextJs, to route to different page, you can use Link. 
Differ wtih router.push, it do automatically client-side navigation. or SPA (Single Page Application)
https://nextjs.org/docs/app/api-reference/components/link

Dynamic Route
If the route require a query or other id, you need to specify it
You need to add three Dots specifically. 
Within the folder route, you need to add [ ... ]. The dot dot dot is the id or query that you want to specify.
To access the route from the url, you need to 
https://nextjs.org/docs/app/getting-started/layouts-and-pages

Using the HTML a tag, we are using as hard re-directed. 


NextJS route group (Organizational Route)
https://nextjs.org/docs/app/api-reference/file-conventions/route-groups#convention
If you want to had a seperate folder but you do not want it to be accessible to public, you can use the 
route group to prevent the folder structure from being accessible to public.
To do it, use the paranthesis () around the folder name.