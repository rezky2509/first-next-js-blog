"use client"

import { Search, Loader2 } from 'lucide-react'
import React, { useState } from 'react'
import { Input } from '../ui/input'
import { useQuery } from 'convex/react'
import { api } from '@/convex/_generated/api'
import Link from 'next/link'

// making buffer between key-input 
import {useDebounce } from 'use-debounce'

const SearchInput = () => {
  const [term,setTerm] = useState('')
  const [open,setOpen] = useState(false)
  // Set the term (what the user type, then the second params is the delay)
  const [debouncedTerm] = useDebounce(term,500)

  // const results = useQuery(
  //   api.posts.searchPosts,
  //   // Only run the query if the term length is greater than 2 
  //   term.length>=2 ? {
  //     limit : 5, term: term
  //   }: "skip" //skip meaning don't query the data
  // )
  const results = 
    useQuery(
      api.posts.searchPosts,
      debouncedTerm.length>=2 ? {
        limit: 5, term:term 
      } : "skip"
    )

  // Listen to HTML event Change
  function handleInputChange(event: React.ChangeEvent<HTMLInputElement>){
    setTerm(event.target.value)
    setOpen(true)
  }

  return (
    // z index enable overflow
    <div className='relative w-full max-w-sm z-10'>
   {/*      position: relative keeps an element in the normal document flow and offsets it from itself, 
    while position: absolute removes an element from the document flow and positions it relative to its nearest positioned ancestor
    besides that actually turns the element into a block-level box, even though its width shrinks to fit its content.  */}
        <div className='relative'>
            <Search className='absolute left-2.5 top-2 size-4 text-muted-foreground'/>
            <Input 
            autoComplete="off"
            type="search" 
            placeholder='Search blog'
            value={term}
            onChange={handleInputChange}
             className='w-full pl-8 bg-background'/>
        </div>
        {/* Show the recommendation if terms character is greater than or equal 2 */}
        {open && term.length>=2 && (
          <div className='absolute top-full mt-2 rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0
          zoom-in-95'>
            {results === undefined ? (
              <div className='flex items-center justify-center p-4 text-sm text-muted-foreground'>
                <Loader2 className='mr-2 size-4 animate-spin'/>
                Searching...
              </div>
            ) : results.length === 0 ? (
              <p className='p-4 text-sm text-muted-foreground text-center'>
                No results found.
              </p>
            ) : (
              // If result found 
              <div className='py-1'>
                {results.map((post)=>(
                  <Link 
                  className='flex flex-col px- py-2 text-sm hover:bg-accent hover:text-accent-foreground cursor-pointer' 
                  href={`/blog/${post._id}`} 
                  onClick={()=>{
                    setOpen(false)
                    setTerm("")
                  }}
                  key={post._id}>
                    <p className='py-2 px-3 text-sm font-tight font-xs truncate'>{post.title}</p>
                    <p className='text-xs text-muted-foreground p-2'>{post.body.substring(0,60)}</p>
                  </Link>
                ))}
              </div>
            )
          }
          </div>
        )}  
    </div>
  )
}

export default SearchInput