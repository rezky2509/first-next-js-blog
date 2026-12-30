"use client"

import { Card, CardContent, CardHeader } from '../ui/card'
import { MessageSquare, Trash } from 'lucide-react'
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
import { Dialog, DialogContent, DialogHeader, DialogTrigger,DialogDescription, DialogFooter } from '../ui/dialog'
import { useTransition } from 'react'
// import { fetchAuthQuery } from '@/lib/auth-server'
// import { useAuthQuery } from 'better-auth/client'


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
    // const params = useParams<{blogId: Id<'posts'>}>()
    // since the params now is type of slug, we use string 
    const params = useParams<{blogId: string}>()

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

    const deleteComment = useMutation(api.comments.deleteCommentsbyPostIdAndUserId)

    const form = useForm({
        defaultValues:{
            body:'',
            // it should be slug. 
            postId: params.blogId
        },
        validators:{
            onChange: commentSchema
        },
        // / ✅ `value` is automatically inferred as { body: string; postId: Id<'posts'> }
        onSubmit: async({value})=>{
           try {
            await createComment(value)
            toast.success("Successfully comment")
            form.reset()      
           } catch (error) {
            toast.error(`Failed to create post ${error}`)      
           } 
        }
    })

    type RemoveCommentArgument =  {
        authorId: string,
        _id: Id<"comments">,
    }

    // using UseTransition hook
    //  is a React Hook that lets you render parts of the UI in the 
    // background without blocking user interactions
    // isDeleting will return boolean
    // true value when running the code 
    // false value when completed the code
    const [isDeleting,startTransition] = useTransition()

    async function removeComment(data: RemoveCommentArgument){
        // Do not fetch the current user comment where potential spoofing can occure 

        startTransition(async()=>{
            await new Promise((resolver)=>setTimeout(resolver,500))
            try{
                await deleteComment(data)
                toast.success('Comment deleted')
            }catch(error){
                console.log(error)
                toast.error(`Failed to delete comment \n ${error}` )
            }
        })
    }

  return (
    <>
        <Card className='rounded-md'>
            {/* Make it inline  */}
            <CardHeader className='flex flex-row items-center gap-2 border-b'>
                <MessageSquare className='size-5'/>
                <h2 className='text-xl font-bold'>{data?.length} Comments</h2>
            </CardHeader>
            {/* This is the profile, date and profile picture */}
            <section>
                {data?.map((comment)=>(
                    <div className='m-5' key={comment._id}>
                        {/* Use flex so that it is flexible  */}
                        <div className='grid grid-cols-2'>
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
                            <div className='flex item justify-end'>
                                {userID ? (
                                // Then check if the comment belong to the current user
                                <>
                                    {comment.authorId == userID ? (
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Trash className='cursor-pointer'/>
                                                </DialogTrigger>
                                                <DialogContent className="rounded-md">
                                                    <DialogHeader>
                                                        Dare you delete this ?
                                                    </DialogHeader>
                                                    <DialogDescription>
                                                        {comment.body}
                                                    </DialogDescription>
                                                    {/* Dialog footer had set default is flex felx-col-reverse
                                                    meaning, the flexing set is reverse meaning it starting from the right not left */}
                                                    <DialogFooter className='items-center sm:justify-center'>
                                                            <Button
                                                            disabled={isDeleting}
                                                            variant={"destructive"}
                                                            onClick={()=>{
                                                                removeComment(
                                                                    {
                                                                        _id: comment._id,
                                                                        authorId: comment.authorId  
                                                                    }
                                                            )
                                                            }}    
                                                            className="cursor-pointer rounded-md bg-destructive text-white dark:bg-destructive dark:hover:bg-destructive/90">
                                                            {isDeleting ? <Spinner/>: 'Delete'}</Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                    ): null}
                                </>
                                ) : null}
                            </div>
                        </div>

                        <div className='mt-5 mb-2'>
                            <p className='text-sm text-foreground'>{comment.body}</p>       
                        </div>
                        <Separator className="mt-2"/>
                    </div>
                ))}
            </section>
            {/* This is the comment */}

            {/* Comment Section */}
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