"use server"

import z from "zod";
import { postBlogSchema } from "./schemas/blog";

// Convex endpoint
import {api} from '@/convex/_generated/api'

// To mutate data 
import {fetchMutation} from 'convex/nextjs'
import { redirect } from "next/navigation";
import { fetchAuthAction, fetchAuthMutation, getToken } from "@/lib/auth-server";
import { ConvexError } from "convex/values";
import { revalidatePath } from "next/cache";

// This directive is important to let know Nextjs that this is server action

// Before using the server function from convex, make sure tha folder
// file from lib/auth-server.ts, the baseURL must be set to /api/auth/ 
// this to ensure that the endpoint from convex and better auth is accessible

// If the server is not working 
export type ActionResult = {
    status: 'Success' | 'Failed',
    message?: string | undefined,
}

// This the server action or function
export async function createBlogAction(values: z.infer<typeof postBlogSchema>){   


    // 1. Manual fetchMutation with manual token validation 
    // Get the token from the stored cookies
    // const token = await getToken()
    // console.log(`The token ${token}`)

    // await fetchMutation(
    //     // The endpoint first param
    //     api.posts.createPost,
    //     // second params is the body
    //     {
    //         body: parsed.data.content,
    //         title: parsed.data.title
    //     },
    //     // Third param is the token that is an object
    //     { token }
    // )

    // Generate the pre-signed upload image url
    try {
        // Validate the data 
        const parsed = postBlogSchema.safeParse(values)

        if(!parsed.success){
            throw new Error('Something wrong')
        }
        
        const imageUrl = await fetchAuthMutation(
            // Referring to the convex endpoint
            api.posts.generateImageUploadUrl,
            // Second argmunet is required, but it can be empty object
            {},
        )
        const uploadResult = await fetch(imageUrl!,{
            method: 'POST',
            headers:{
            //   The ! tells typescript to not worry about it, that it will not be undefined  // 
                'Content-Type': parsed.data.image?.type!
            },
            // Use the parsed(that received as an argument from the client)
            body:parsed.data.image
        })


        // if upload fail 
        if(!uploadResult.ok){
            return {
                status: 'Failed',
                message: 'Unable to upload image'
            }
        }

        // Fetching the storage id 
        // Parsing to json first 
        // using the destructre making sure that it match 
        // with the field or column name from the database
        const {storageId} = await uploadResult.json()

        // Storing to database storage id 
        // 2. Automated token insertion using fetchauthmutation 
        const resultMutation = await fetchAuthMutation(
            // The endpoint first param
            api.posts.createPost,
            // second params is the body
            {
                body: parsed.data.content,
                title: parsed.data.title,
                // Store the image storage id directly to the database
                imageStorageId : storageId
            }
        )
        console.log(`The result ${JSON.stringify(resultMutation)}`)     


        // This syntax means, once the data or the business logic of this 
        // code completed, this will (cache the data from this route)
        // On-demand revalidation is typically triggered inside a Server Action. 
        // After the business logic completes (for example, inserting new data), 
        // you call revalidateTag or revalidatePath to invalidate the related cache. 
        // Next.js then serves fresh data the next time that content is requested.
        revalidatePath('/blogs')
        // You can refresh the stale cache from the path as many as you want
    } catch (error) {
        throw new ConvexError('Something went wrong')
    }
    // Redirecting from server action
    // https://nextjs.org/docs/app/api-reference/functions/redirect
    // return redirect("/")
}