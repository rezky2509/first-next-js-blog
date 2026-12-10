import React from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'

const AuthLayout = ({children}: {children: React.ReactNode}) => {
  return (
    // items center adjust vertically and horizontaylly
    // Make the body to be full screen
    <div className='min-h-screen flex items-center justify-center'>
      {/* The top is 5px and left is 5px from top-left corner of the screen */}
        <div className='absolute top-5 left-5'>
          {/* Using button variant to create a button within the link */}
            <Link href="/" className={`${buttonVariants({variant: "link"})} rounded-sm`}>
                <ArrowLeft />
                Go Back
                {/* <Button>Go Back</Button> */}
            </Link>
        </div>
        {/* Render the children component to the screen. 
        max-w-md give the max width of the component to be 720px */}
        <div className='w-full max-w-md max-w-xl mx-auto'>
            {children}
        </div>
    </div>
  )
}

export default AuthLayout