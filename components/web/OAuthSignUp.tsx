"use client"
import { Button } from "@/components/ui/button"
import React, { useTransition } from 'react'
import { GitHubIcon } from "../ui/svg-auth"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"

const OAuthSignUp = () => {
    const [isBusy,setTransiton] = useTransition()

    async function handleLogin(){
        setTransiton(async()=>{
            await authClient.signIn.social(
                {
                    provider:"github",
                    callbackURL:"/"
                },{
                    onSuccess:()=>{
                        toast.success('Login success')
                    }
                }
        )
        })
    }

  return (
    <div className='flex justify-center mt-5'>
        <Button className="p-8 rounded-md"
        disabled={isBusy}
        onClick={handleLogin}
        >
            <GitHubIcon/>
            Github
        </Button>
    </div>
  )
}

export default OAuthSignUp