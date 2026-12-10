import React from 'react'
import Link from 'next/link'

const Contact = () => {
  return (
    <div>Hello fom the contact page 
      <br />
      {/* Navigating to different page without hard refresh. Only applicable for CSR */}
      <Link className="text-blue-500 underline" href="/contact/contact-details">Contact Details</Link>
    </div>
    
  )
}

export default Contact