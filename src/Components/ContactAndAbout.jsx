import React from 'react'

export default function ContactAndAbout({title}) {
    return (
        <div className='poster-about h-60 w-full mt-24 flex justify-center items-center'>
            <h1 className='text-5xl font-medium text-white'>{title}</h1>
        </div>
    )
}
