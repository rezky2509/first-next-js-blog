"use client"

import { loginSchema } from '@/app/schemas/auth'
import { AnyFieldApi, useForm } from '@tanstack/react-form'
import { authClient } from "@/lib/auth-client"
import { Card,CardHeader,CardTitle,CardDescription,CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Separator } from '@/components/ui/separator'
import { useRouter } from "next/navigation"
import { toast } from 'sonner'
import { Spinner } from "@/components/ui/spinner"
import OAuthSignUp from '@/components/web/OAuthSignUp'


function FieldInfo({field}:{field: AnyFieldApi}){
  // if the form is not touched or no value has been inserted. 
  if(!field.state.meta.isTouched)return null

  // Return as JSX if is touched is true
  return (
    <>
    {/* Display the error */}
      {field.state.meta.errors.map((error, i)=> (
        <em key={i} role="alert" className="block text-red-500 text-sm">
          {typeof error === "string" ? error : error?.message ?? String(error)}
        </em>
      ))}    
    </>
  )
}


const LoginPage = () => {
      const router = useRouter()
  

  // Initiate the tanstack forrm 
      const form = useForm({
          defaultValues:{
              email:"",
              password:""
          },
          validators:{
              onChange: loginSchema
          },
          
          // Tanstack automatically converted the type from validator
          onSubmit: async({value})=>{
              console.log('Signing in')
              await authClient.signIn.email({
                email: value.email,
                password: value.password,
                fetchOptions:{
                  onSuccess:()=>{
                    toast.success('Login Success')
                    router.push('/')
                  },
                  onError: (error)=>{
                    toast.error(error.error.message)

                  }
                }
              })
          },
          // onSubmitInvalid(props) {
          //   // console.log(props)
          // },
      })

  return (
    <>
        <Card className="rounded-lg">
            <CardHeader>
              <CardTitle>Sign in</CardTitle>
              <CardDescription>Welcome back</CardDescription>
            </CardHeader>
            <CardContent>
                {/* onSubmit is for submitting the form. It can be called multiple times, depending on the validation schema */}
                <form onSubmit={(e)=>{
                  // during click event, called the form from tanstack form hook
                    e.preventDefault();
                    form.handleSubmit();
                }}>
                    <form.Field name="email" >
                        {/* Render Props to render the HTML tag */}
                        {(field)=>
                        <div>
                            <FieldInfo field={field} />
                            <Input 
                            value={field.state.value}
                            //  If the error true, make the outer line red
                            aria-invalid={field.state.meta.errors.length > 0}
                            className="mb-2 rounded-md"
                            onChange={(e)=>field.handleChange(e.target.value)}
                            placeholder="Email"/> 
                        </div>
                        }
                    </form.Field>
                    <form.Field name="password" >
                        {/* Render Props to render the HTML tag */}
                        {(field)=>
                        <div>
                            <FieldInfo field={field} />
                            <Input 
                            value={field.state.value}
                            //  If the error true, make the outer line red
                            aria-invalid={field.state.meta.errors.length > 0}
                            type="password"
                            className="mb-2 rounded-md"
                            onChange={(e)=>field.handleChange(e.target.value)}
                            placeholder="*****"/> 
                        </div>}
                    </form.Field>
                    
                    {/* Subscribing the state */}
                    {/* https://tanstack.com/form/latest/docs/framework/react/guides/basic-concepts#reactivity */}
                    {/* Subcribe is listening to reactivity of state changes on the DOM element */}
                    <form.Subscribe 
                    // Can submit can be true when the form is actually submitting. 
                    // It checks more than just validation — it also checks whether the form is currently submitting or validating.
                    // Roughly under the hood it do => canSubmit = isValid && !isSubmitting && !isValidating
                    selector={(state) => [state.isSubmitting]}>
                      {/* Listening to these two event */}
                      {([isSubmitting]) => (
                        <Button
                        disabled={isSubmitting}
                          className="rounded-md mt-5 w-full"
                          type="submit"
                        >
                          {isSubmitting ? <Spinner /> : "Login"}
                        </Button>
                      )}
                  </form.Subscribe>
                  </form>

                  <Separator className="mt-5"/>
                  <h4 className='flex justify-center pt-2'>or login with</h4>
                  <OAuthSignUp/>

                  {/* https://react.dev/reference/react/useTransition */}
                  {/* You can use useTransition hook to render ui on the background while waiting authorization from convex to checking to finish the  */}
            </CardContent>
        </Card>
    </>
  )
}

export default LoginPage