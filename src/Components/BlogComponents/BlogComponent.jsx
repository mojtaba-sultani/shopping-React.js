import React from 'react'
import { Link } from 'react-router'
import { FaLongArrowAltRight } from "react-icons/fa";
export default function BlogComponent({day,month,year,image,title,detalis,admin,category,comments,id}) {
    return (
        <>
            <div className='w-full max-w-[1280px] mx-auto my-14 flex flex-col gap-8'>
                <Link to={`/blog/${id}`} className=' flex justify-center'>
                <div className='relative overflow-hidden'>
                    <img src={image} className='w-full max-w-[825px] h-full max-h-[415px] transition-transform duration-500 hover:scale-110'/>
                    <div className='w-[70px] h-[70px] bg-white text-gray-700 flex flex-col gap-1 absolute left-3 top-4 justify-center items-center'>
                        <span className='text-3xl font-bold'>{day}</span>
                        <span className='text-sm font-normal'>{month} - {year}</span>
                    </div>
                </div>
                </Link>
                <Link to={`/blog/${id}`} className='text-2xl font-medium transition duration-200 hover:text-coustom-purple text-white px-4 lg:px-0'>{title}</Link>
                <p className='text-gray-400 text-wrap p-4 lg:px-0'>{detalis}</p>
                <div className='flex gap-4 flex-col md:flex-row md:justify-between lg:items-center px-4 lg:px-0 mb-8'>
                    <div className='flex gap-2'>
                        <span className='pe-2 border-e border-gray-300'>ByAdmin{admin}</span>
                        <span className='pe-2 border-e border-gray-300'>{category}</span>
                        <span className='pe-2 border-e border-gray-300'>{comments}</span>
                    </div>
                    <Link to={`/blog/${id}`} className='flex items-end hover:text-coustom-purple transition duration-200 ease-in gap-2 font-bold'>Continue Reading
                        <FaLongArrowAltRight size={20} />
                    </Link>
                </div>
            </div>
        </>
    )
}
