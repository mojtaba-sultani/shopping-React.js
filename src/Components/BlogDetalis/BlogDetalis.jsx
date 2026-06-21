import React, { useEffect } from 'react'
import { useParams } from 'react-router'
import blogs from '../../Datas/BlogDatas'

export default function BlogDetalis() {
    const params = useParams()
    console.log(params)
    let detailsData = blogs.find(blog => blog.id == params.blogID)
    useEffect(()=>{
        window.scroll(0,0)
    },[])
    return (
        <div className=' w-full max-w-[1280px] mx-auto my-24 flex flex-col gap-8 items-center'>
            <div className='relative overflow-hidden'>
                <img src={detailsData.image} className='w-full max-w-[825px] h-full max-h-[415px] transition-transform duration-500 hover:scale-110' />
                <div className='w-[70px] h-[70px] bg-white text-gray-700 flex flex-col gap-1 absolute left-3 top-4 justify-center items-center'>
                    <span className='text-3xl font-bold'>{detailsData.time.day}</span>
                    <span className='text-[12px] font-semibold'>{detailsData.time.month} - {detailsData.time.year}</span>
                </div>
            </div>
            <div className='flex gap-4 flex-col md:flex-row md:justify-between lg:items-center px-4 lg:px-0 mb-8'>
                <div className='flex gap-2'>
                    <span className='pe-2 border-e border-gray-300'>ByAdmin{detailsData.admin}</span>
                    <span className='pe-2 border-e border-gray-300'>{detailsData.category}</span>
                    <span className='pe-2 border-e border-gray-300'>{detailsData.comments}</span>
                </div>
            </div>
            <h1 className='text-4xl font-medium transition duration-200 hover:text-coustom-purple text-white px-4 lg:px-0'>{detailsData.title}</h1>
            <p className='text-gray-300 text-wrap p-4 lg:px-0'>{detailsData.detalis}</p>
            <h1 className='text-2xl font-bold'>Leave a Comment</h1>
            <span className='text-gray-300'>Your email address will not be published. Required fields are marked *</span>
            <form action="" className='w-full flex flex-col gap-6'>
                <textarea name="" id="" placeholder='Comments' className='outline outline-1  border-gray-300 p-3 w-full bg-transparent resize-none focus:border-none focus:outline-coustom-purple' rows={6}></textarea>
                <input type="text" placeholder='Name' required className='max-w-[300px] w-full bg-transparent outline outline-1 border-gray-300 p-3 focus:border-none focus:outline-coustom-purple' />
                <input type="text" placeholder='Email' required className='max-w-[300px] w-full bg-transparent outline outline-1 border-gray-300 p-3 focus:border-none focus:outline-coustom-purple' />
                <input type="text" placeholder='Website' className='max-w-[300px] w-full bg-transparent outline outline-1 border-gray-300 p-3 focus:border-none focus:outline-coustom-purple' />
                <button className='bg-black text-white max-w-[200px] w-full p-3 hover:bg-coustom-purple transition duration-300 ease-in rounded-full'>POST COMMENT</button>
            </form>
        </div>
    )
}
