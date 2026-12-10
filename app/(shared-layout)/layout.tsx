import { Navbar } from '@/components/web/navbar'
import React, {ViewTransition} from 'react'

// To be able to render the children component, pass as props
// Note: React.ReactNode can also be a function component 
// (which is the child that being rendered from the app)
const sharedLayout = ({children}: {children: React.ReactNode}) => {
    // This component or layout only accessible within this folder structure. 
    // external folder is not being able to be accessible
  return (
    <div>
        <Navbar/> 
        {/* This is shared layout */}

        {children}
    </div>
  )
}

export default sharedLayout