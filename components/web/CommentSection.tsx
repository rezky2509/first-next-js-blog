"use client"

import { Card, CardContent, CardHeader } from '../ui/card'
import { MessageSquare } from 'lucide-react'
import { AnyFieldApi, useForm } from '@tanstack/react-form'
import { commentSchema } from '@/app/schemas/comment'
import { Textarea } from '../ui/textarea'
import { Button } from '../ui/button'
import { Spinner } from '../ui/spinner'
import { useParams } from 'next/navigation'
import { Id } from '@/convex/_generated/dataModel'
import { Preloaded, useMutation, usePreloadedQuery, useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import { toast } from 'sonner'
import { Avatar, AvatarFallback } from '../ui/avatar'
import { AvatarImage } from '../ui/avatar'
import { Separator } from '../ui/separator'
import { fetchAuthQuery } from '@/lib/auth-server'
import { useAuthQuery } from 'better-auth/client'


// Error Message from Tanstack Form 
function FieldInfo ({field}:{field: AnyFieldApi}) {
    if(!field.state.meta.isTouched)return null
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

// Receiving the params as props
// Option 2 of caching and reactivity of the pre-loadedqueryty
const CommentSection = (props: {
    // The type is the preloaded return result 
    preloadedComments: Preloaded<typeof api.comments.getCommentsbyPostById>
}) => {
    // The Generic is required to be ensure the type safe that 
    // it only allow for the URL id of type convex id with following the post id
    // Then, we can use Destructure it
    // it need to be id from posts because it need to fetch from the post id
    // Remember the naming postId must match the folder naming scheme for dynamic routing
    const params = useParams<{blogId: Id<'posts'>}>()
    // Get the user id 

    // Ways to load the comment and keeping the subscribe mechanism
    // Option 1
    // 1. Fetching the data from the client side
    // By default, Convex is reactive meaning,
    // it update the data immediately when new record is being inserted
    // const data = useQuery(api.comments.getCommentsbyPostById,{
    //     postId: params.blogId
    // })

    // Option 2
    // By fetching the pre-load query from the parent component
    // Look at the post/blog component file
    // the argument is what the props require to be sent from the parent component
    const data = usePreloadedQuery(props.preloadedComments)

    // Mutating the data(if comment were submitted)
    const createComment = useMutation(api.comments.createComment)

    // get the user data that is loggedin
    const userID = useQuery(api.presence.getUserId)

    const form = useForm({
        defaultValues:{
            body:'',
            postId: params.blogId
        },
        validators:{
            onChange: commentSchema
        },
        // / ✅ `value` is automatically inferred as { body: string; postId: Id<'posts'> }
        onSubmit: async({value})=>{
            // console.log(value)
           try {
            await createComment(value)
            toast.success("Successfully comment")
            form.reset()      
           } catch (error) {
            toast.error(`Failed to create post ${error}`)      
           } 
        }
    })

  return (
    <>
        <Card className='rounded-md'>
            {/* Make it inline  */}
            <CardHeader className='flex flex-row items-center gap-2 border-b'>
                <MessageSquare className='size-5'/>
                <h2 className='text-xl font-bold'>{data?.length} Comments</h2>
            </CardHeader>
            <section>
                {data?.map((comment)=>(
                    <div className='m-5' key={comment._id}>
                        {/* Use flex so that it is flexible  */}
                        <div className='flex items-center gap-3'>
                            <Avatar className="size-10">
                                <AvatarImage src={`https://avatar.vercel.sh/${comment.authorName}`}
                                alt={comment.authorName}
                                />
                                <AvatarFallback>
                                   {comment.authorName.slice(0,2).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className='mt-[-8]'>
                                <h3 className='font-bold text-md col-start-2'>{comment.authorName}</h3>
                                <p className='text-[10px] text-muted-foreground'>{new Date(comment._creationTime).toLocaleDateString(undefined,{
                                    day: "numeric",
                                    month: "long",
                                    year:"numeric"
                                })}</p>
                            </div>
                        </div>
                        <div className='mt-5 mb-2'>
                            <p className='text-sm text-foreground'>{comment.body}</p>       
                        </div>
                        <Separator className="mt-2"/>
                    </div>
                ))}
            </section>
            <CardContent>
                {userID ? (
                    <form 
                    className='mt-5'
                    onSubmit={(e)=>{
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                    >
                        
                    <form.Field
                    name="body">
                    {(field)=>                    
                        <div>
                                {/* Render the error  */}
                                <FieldInfo field={field}/>
                                <Textarea
                                value={field.state.value}
                                aria-invalid={field.state.meta.errors.length>0}
                                onChange={(e)=>field.handleChange(e.target.value)}
                                placeholder='Write a comment...'
                                className='rounded-md'/>
                        </div> }
                    </form.Field>

                    <form.Subscribe selector={(state) => [state.isSubmitting]}>
                        {([isSubmitting]) => (
                            <Button type="submit" disabled={isSubmitting} className="mt-4 rounded-md">
                                {isSubmitting ? <Spinner /> : "Post Comment"}
                            </Button>
                        )}
                    </form.Subscribe>
                    </form>
                ): (
                    <div className='text-center'>
                    <p className='text-xs text-muted-foreground'>Please Login to comment</p>       
                    </div>
                )}

            </CardContent>
        </Card>
    </>
  )
}

export default CommentSection