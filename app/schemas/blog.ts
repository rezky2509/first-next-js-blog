// Schema for Validation
import { z } from "zod";


export const postBlogSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters long'),
    content: z.string().min(10,'Content minimum of 10 '),
    // This is for file instance, we can also check the size, type etc. but for now this is enough. 
    // image: z.instanceof(File,{
    //     // Error Message
    //     error:'Please select an image'
    // })
    // This is legacy code. Using the latest V4. as shown 
    // https://zod.dev/api#files
    // Using union because it can accept two type
    // Because, on tanstack form the default value should be undefined since 
    // there is no image is upload YET
    // image: z.union(
    //     [z.file().refine(
    //     // refine meaning the file type only
    //     (File) => ["image/jpeg", "image/jpg", "image/png"].includes(File.type),
    //     "Only accept .jpg, .jpeg, .png"
    //     ),
    //     // The second type
    //     z.undefined()])
    //     // Preventing ESlint error because, during pre-render the 
    //     // image is undefined and not yet being upload
    //     // So your defaultValues can stay undefined, and parsed.data.image.type works without ?. or !
    //     .refine((file): file is File => file !== undefined, "Image is required")
    // Simpler Zod checking
    image:
    z.union(
        [z.file()
        .mime(['image/jpeg','image/png'],'Image only accept .jpeg and .png')
        .max(1*1024*1024)
        .refine((file): file is File => file !== undefined, "Image is required")]
    )

})