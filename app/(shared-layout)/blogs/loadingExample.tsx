// THis is streaming or loading the skeleton
import React from 'react'

// This will load idiately as soon as user hit /blogs 
// But, this loading fill will suspend or delay the route or page file. 

// https://react.dev/reference/react/Suspense
// Suspense in react is, let you display fallback UI while waiting for the component to render
// Let you display an alternative HTML element while waiting for data that is asynchronous to loaded
// This is similar to react lazy loading// But, for next js we need to use suspense

const LoadingBlog = () => {
  return (
    <div>LoadingBlog</div>
  )
}

export default LoadingBlog