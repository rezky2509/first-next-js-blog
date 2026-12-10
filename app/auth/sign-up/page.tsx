"use client"
import { signUpSchema } from "@/app/schemas/auth"
import { Card,CardHeader,CardTitle,CardDescription,CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Tanstack Import
import {useForm, type AnyFieldApi} from '@tanstack/react-form'
import { Input } from "@/components/ui/input"
import { authClient } from "@/lib/auth-client"

import {toast} from "sonner"
import { useRouter } from "next/navigation"
 



// Re-use it to display error message
function FieldInfo({ field }: { field: AnyFieldApi }) {
// https://tanstack.com/form/latest/docs/reference/type-aliases/AnyFieldApi
// A type representing the Field API with all generics set to any for convenience.
// TanStack Form defines it as the generic FieldApi type with all the type parameters set to any,

// isTouched becomes true once the user has interacted with the field, 
// usually by typing in it. It doesn’t check whether the value changed from its default.

// isDirty is true when the field’s value differs from its default value. 
// An empty string is the default here, so a field is dirty only after the user types something.

// isBlurred becomes true when the user leaves the field, 
// which onBlur={field.handleBlur} triggers.

// isTouched: the user has interacted with the field, usually by typing in it.

// isDirty: the value differs from the default. The user has typed something.the value differs from "", the default, so the field is dirty. If the user types and then deletes everything, 
// the value is back to "" and isDirty becomes false again. It doesn’t track each keystroke.
// isDirty is false while the value matches the default value, and true once it differs from the default.

// isBlurred: the user has left the field, which onBlur={field.handleBlur} triggers.
  if (!field.state.meta.isTouched) return null
//   This is what the object return on field 
  // console.log(field.state.meta)
//   isValidating": false,
//   "isTouched": true,
//   "isBlurred": false,
//   "isDirty": false,
//   "isPristine": true,
//   "isValid": false,  
//   "isDefaultValue": true,
//   "errors": [
//     {
//       "origin": "string",
//       "code": "too_small",
//       "minimum": 6,
//       "inclusive": true,
//       "message": "Password must be at least 6 characters long",
//       "path": ["password"]
//     }
//   ],
//   "errorMap": {
//     "onSubmit": "[collapsed in screenshot]"
//   },
//   "errorSourceMap": {
//     "onSubmit": "form"
//   },
//   "_arrayVersion": 0,
//   "_pendingValidationsCount": 0
// }
  return (
    <>
      {field.state.meta.errors.map((err, i) => (
        <em key={i} role="alert" className="block text-red-500 text-sm">
          {typeof err === "string" ? err : err?.message ?? String(err)}
        </em>
      ))}
    </>
  )
}


const SignUp = () => {
    const router = useRouter()

    // Tanstack Form Defintion
    const form = useForm({
        defaultValues:{
            name:"",
            email:"",
            password:""
        },
        validators:{
            onChange: signUpSchema
        },
        // Tanstack automatically converted the type from validator
        onSubmit: async({value})=>{
            // console.log(value)    
            // const res = await authClient.signUp.email({
            //   email: value.email,
            //   password: value.password
            // }); 
            await authClient.signUp.email({
              email: value.email,
              password: value.password,
              // Better auth uses name field not username
              name: value.name,
              fetchOptions:{
                  onSuccess: ()=>{
                      // Toast is not supported, only sonner that is based on radix ui
                      // https://ui.shadcn.com/docs/components/radix/sonner
                      toast.success('Account created successfull')
                      router.push('/')
                  },
                  onError: (error)=>{
                      toast.error(error.error.message)
                  }
              }
            }
          )
        },
        onSubmitInvalid(props) {
          // console.log(props)
        },
    })

  return (
    <Card className="rounded-lg">
        <CardHeader>
          <CardTitle>Sign Up</CardTitle>
          <CardDescription>Sign up to your account</CardDescription>
        </CardHeader>
        <CardContent>
            {/* onSubmit is for submitting the form. It can be called multiple times, depending on the validation schema */}
            <form onSubmit={(e)=>{
              // during click event, called the form from tanstack form hook
                e.preventDefault();
                form.handleSubmit();
            }}>
                <form.Field name="name" 
                    children={(field)=>{
                        // You can view the meta data of the state
                        // console.log(field.state.meta)
                        return (
                        <>
                          <div>
                              <FieldInfo field={field} />
                              <Input
                              type="text" 
                              value={field.state.value} 
                              //  If the error true, make the outer line red
                              aria-invalid={field.state.meta.errors.length > 0}
                              className="mb-2 rounded-md"
                              onChange={(e)=>field.handleChange(e.target.value)} 
                              placeholder="Username"/>
                              {/* Pass the field since it hold the meta data to know if the field is touched or not
                                  and if the field is touched then show the error. this is 
                                  what i meant by use this function in 
                                  the tanstack guide */}
                          </div>
                        </>
                        )
                    }}>
                </form.Field>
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
                <Button className="rounded-md mt-5 w-full" type="submit">Submit</Button>
            </form>
        </CardContent>
    </Card>
  )
}

export default SignUp