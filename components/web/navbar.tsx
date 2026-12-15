"use client"

import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import { ThemeToggle } from "./theme-toggle"
import { useConvexAuth } from "convex/react"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import SearchInput from "./searchInput"

// Only route need the default syntax
export const Navbar = () => {

    // Validating the user session 
    // There are mproperties on useConvexAuth, check the docsore 
    const {isAuthenticated, isLoading} = useConvexAuth()

    // Initialize the useRouter hook 
    const router = useRouter()

  return (
    <nav className="w-full py-5 flex items-center justify-between">
        <div className="flex items-center gap-8">
            <Link href="/"><h1 className="text-3xl text-primary font-bold">
                Next<span>Noob</span>
                </h1>
            </Link>
            <div className="flex items-center gap-2">
                {/* Using route */}
                <Link className={buttonVariants({variant: "link"})} href="/">Home</Link>
                <Link className={buttonVariants({variant: "link"})} href="/blogs">Blog</Link>
                {isAuthenticated ? (<Link className={buttonVariants({variant: "link"})} href="/create">Create</Link>) : (null)}
            </div>
        </div>

        {/* Most Right */}
        <div className="flex items-center gap-2">
            <div className="hidden md:block mr-2">
            <SearchInput/>
            </div>
            {/* If it is currently loading or checking the session */}
            {isLoading ? null : isAuthenticated ? (
                // Render the logout 
                <Button onClick={()=>authClient.signOut({
                    // an object during sign out api call
                    fetchOptions:{
                        onSuccess: ()=>{
                            // Toast is not supported, only sonner that is based on radix ui
                            // https://ui.shadcn.com/docs/components/radix/sonner
                            toast.success('Logout successfull')
                            // Then push to the component to different page
                            router.push('/')
                        },
                        onError: (error)=>{
                            toast.error(error.error.message)
                        }
                    }
                })}>
                    Logout
                </Button>
            ) : (
                <>
                {/* // Invoking the buttonVariants component to styled the link component */}
                 <Link className={buttonVariants()} href="/auth/sign-up">
                 Sign Up
                </Link> 
                <Link className={buttonVariants({variant:"secondary"})} href="/auth/login">
                Login
                </Link> 
                {/* // Theme toggle button  from shadcn */}
                </>
            )}
            <ThemeToggle/>  
        </div>
    </nav>
  )
}