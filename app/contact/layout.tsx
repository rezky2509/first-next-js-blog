import React from 'react'

// This is the layout of the contact page
// orAKA the Contact file is the parent of this file.
// and the ContactDetails file is the child of this file.

// So this determine the layout or basic layout for this page 
// to be reusable within this route or the sub route

const ContactLayout = ({children}:{children: React.ReactNode}) => {
  return (
    <div>
      <h1>Hello from the contact layout or parent</h1>
      {/* Render the children component below here */}
      {children}
    </div>
  )
}

export default ContactLayout