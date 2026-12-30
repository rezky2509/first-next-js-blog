// import { Id } from "@/convex/_generated/dataModel";
import z from "zod";

export const commentSchema = z.object({
    body: z.string().min(3,"You need at least 3 character"),
    // the post id need to be type of convex ID format
    // Create GEnerics from the id that is refere to the posts table
    // postId: z.custom<Id<"posts">>()
    // since the params is now slug, we use string
    // slug: z.string()
    postId: z.string()
})