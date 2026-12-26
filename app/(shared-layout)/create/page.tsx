"use client"

import { postBlogSchema } from '@/app/schemas/blog'
import { Card,CardHeader, CardTitle,CardDescription, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from "@/components/ui/button"
import { AnyFieldApi, useForm } from '@tanstack/react-form'
import { Spinner } from "@/components/ui/spinner"
import { toast } from 'sonner'
import {useRouter} from 'next/navigation'
import { createBlogAction } from '@/app/action'
import { Field, FieldDescription } from '@/components/ui/field'
import { useRef } from 'react'




// Rendering for the error 
function FieldInfo({field}:{field: AnyFieldApi}){
    // The form not touch 
    if(!field.state.meta.isTouched)return null

    // retun if the form has been touch 
    return (
        <>
            {field.state.meta.errors.map((error,i)=>(
                <em key={i} role="alert" className='block text-red-500 text-sm'>
                    {typeof error==="string" ? error: error.message ?? String(error)}
                </em>
            ))}
        </>
    )
}


const Create = () => {
    // This mutation directly call from the api endpoint on the client side
    // Calling the convex mutation to fetch,update or remove data
    // Calling the server function from the generated endpoint from convex
    // const mutation = useMutation(api.posts.createPost)

    const router = useRouter()

    // Using useRef hook
    // UseRef is persisting or maintaining the value across component render 
    // without re-render when value hchanges.
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Tanstack Form 
    const form = useForm({
        defaultValues:{
            title: '',
            content: '',
            // Image will be undefined because not uploaded
            image: undefined as File | undefined
            // However, there's one issue: file could be undefined 
            // (if the user clears the file input or no file is selected), 
            // but your schema z.instanceof(File) requires a File object, not undefined. 
            // This will cause a type mismatch.
        },
        validators:{
            onChange: postBlogSchema
        },
        onSubmit: async({value,formApi})=>{

            // Inserting the data and using covnex directly
            // This called directly to convex (Without using server action) BAAS
            // await mutation({
            //     body: value.content,
            //     title: value.title
            // })     

            // Option 2. Run the mutation on server action 
            // This approach recommended
            // Need to parse it as File type 
            //formSchema.parse(value) checks the data while the program runs and returns it with the validated type.
            // If value passes every rule, you get the data back, and TypeScript types it using the schema's output, 
            // so image is File instead of File | undefined.
            const data = postBlogSchema.parse(value)
            const result = await createBlogAction(data)
            // This reset the text value to empty
            formApi.reset()
            // resetting the file 
            if (fileInputRef.current) {
                fileInputRef.current.value = '' // Clears the visible file name
            }
            // option 3 using route handler or api endpoint
            // await fetch('/api/create-blog',{
            //     method:'POST'
            // })
            if(result){
                toast.error(result.message)
                console.log(`The error is ${result}`)
            }else{
                toast.success('Post created successfully')
                router.push('/blogs')
            }

        }     
    })

  return (
    <>
    <div className='py-10'>
        <div className='text-center'>
            <h1 className='text-4xl font-semibold tracking-tight sm:text-5xl'>Create Post</h1>
            <p className='text-muted-foreground mt-3t-xl mt-4'>Share your thoughts</p>
        </div>
        <Card className='rounded-sm mt-5 w-full max-w-xl mx-auto'>
            <CardHeader>
                <CardTitle>New Post</CardTitle>
                <CardDescription>Create a new blog article</CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={(e)=>{
                    e.preventDefault();
                    form.handleSubmit()
                }}> 
                {/* Register the field */}
                {/*  Do not pass children as props. Instead, 
                nest children between the opening and closing tags  react/no-children-prop */}
                {/* Do not like this 
                <form.Field name="title" children={(field)=>()}/>
                Instead, wrap within the form.field to render the children
                */}
                <form.Field name="title">
                    {(field) => (
                        <div>
                        <FieldInfo field={field} />
                        <Input
                            type="text"
                            value={field.state.value}
                            aria-invalid={field.state.meta.errors.length > 0}
                            className="mb-2 rounded-md"
                            placeholder="Title"
                            onBlur={field.handleBlur}
                            onChange={(e) => field.handleChange(e.target.value)}
                        />
                        </div>
                    )}
                </form.Field>

                <form.Field
                name="content">
                {(field)=>(
                    <div>
                        {/* Render the error  */}
                        <FieldInfo field={field}/>
                        <Textarea 
                        value={field.state.value}
                        aria-invalid={field.state.meta.errors.length>0}
                        className='mb-2 rounded-md'
                        placeholder='Content'
                        onChange={(e)=>field.handleChange(e.target.value)} 
                        // {/* // When value change, pass it to Tanstack Form Hook
                        />
                    </div>
                )}
                </form.Field>

                <form.Field
                name="image"
               >
               {(field)=>
                    (
                        <div className='pt-5'>
                            <Field>
                                <FieldInfo field={field}/>
                                {/* Input type of file is uncontrol component */}
                                <Input 
                                type="file" 
                                ref={fileInputRef}
                                className='rounded-md pt-2' 
                                // This props determine the file type that is allow
                                accept='image/*'
                                onChange={
                                    // Getting the file during event changes
                                    (event)=>{
                                        // Using the question mark ensuring there will be file 
                                        const file = event.target.files?.[0]

                                        // store it to the event handler of tanstack form
                                        // field.handleChange(file)
                                        // If you code like this, there is a possibility the file still empty or undefined. 
                                        // Hence using the conditional 
                                        if(file){
                                            field.handleChange(file)
                                        }
                                    }
                                }     
                                />            
                                <FieldDescription>Select a picture to upload.</FieldDescription>
                            </Field>
                        </div>
                    )
                }

                </form.Field>

                <form.Subscribe
                selector={(state)=>[state.isSubmitting]}>
                {([isSubmitting])=>(
                <Button type='submit'
                disabled={isSubmitting}
                className="rounded-md mt-5 w-full">{
                    isSubmitting? <Spinner/> : "Create Post"
                }</Button>
                )}
                </form.Subscribe>
                </form>
            </CardContent>
        </Card>
    </div>  
    </>
  )
}

export default Create