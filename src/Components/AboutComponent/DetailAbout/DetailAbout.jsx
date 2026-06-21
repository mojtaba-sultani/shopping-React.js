import React from 'react'
export default function DetailAbout({ title, paragraph1, paragraph2, paragraph3, Reverse,Left,image }) {
    return (
        <div className={`${Reverse ? "flex-col md:flex-row" : "flex-col md:flex-row-reverse"} my-24 flex  justify-between gap-4 md:gap-20  mx-auto content-center px-10 lg:px-36`}>
            <div className='flex flex-col gap-4 w-full lg:w-[60%]'>
                <h1 className='text-2xl font-medium text-white'>{title}</h1>
                <p className='leading-7'>{paragraph1}</p>
                <p className='leading-7'>{paragraph2}</p>
                <p className='leading-7'>{paragraph3}</p>
            </div>
            <div className='w-full lg:w-[40%] mt-14'>
                <div className='w-full  border-[3px] border-gray-300 max-w-[370px]  h-[370px] relative'>
                        <img src={image} className={`w-full h-full absolute ${Left?"left-5 bottom-5":"right-5 bottom-5"} `} />
                </div>
            </div>
        </div>
    )
}
