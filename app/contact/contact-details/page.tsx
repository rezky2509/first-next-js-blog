import React from 'react'
import Link from 'next/link'

// This page is a child of the contact page
// or AKA the Contact file is the parent of this file.

const ContactDetails = () => {
  return (
    <div>
      <div>Hello from the contact details page</div>
      <Link className="text-blue-500 underline" href="/">Home</Link>
    </div>
  )
}

export default ContactDetails