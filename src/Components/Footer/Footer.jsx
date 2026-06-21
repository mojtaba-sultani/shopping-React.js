import React from 'react'
import { NavLink } from 'react-router'
import { FaInstagram } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { FaPinterestP } from "react-icons/fa";
export default function Footer() {

    return (
        <div className='bg-neutral-800'>
            <div className='container mx-auto max-w-xs sm:max-w-screen-sm lg:max-w-screen-lg xl:max-w-screen-xl grid md:grid-cols-2 lg:grid-cols-4  md:place-items-baseline py-20 '>
                <div className="flex flex-col mb-12 lg:mb-0 w-full">
                    <h1 className='mb-8 font-bold text-lg'>Categories</h1>
                    <ul className='gap-3 flex flex-col text-sm text-[#b2b2b2]'>
                        <NavLink>Beauty</NavLink>
                        <NavLink>fragrances</NavLink>
                        <NavLink>furniture</NavLink>
                        <NavLink>groceries</NavLink>
                    </ul>
                </div>
                <div className="flex flex-col mb-12 lg:mb-0 w-full">
                    <h1 className='mb-8 font-bold text-lg'>Help</h1>
                    <ul className='gap-3 flex flex-col text-sm text-[#b2b2b2]'>
                        <NavLink to='/'>Track Order</NavLink>
                        <NavLink to='/'>Returns</NavLink>
                        <NavLink to='/'>Shipping</NavLink>
                        <NavLink to='/'>FAQs</NavLink>
                    </ul>
                </div>
                <div className="flex flex-col mb-12 lg:mb-0 w-full">
                    <h1 className='mb-8 font-bold text-lg'>GET IN TOUCH</h1>
                    <p className='text-sm text-[#b2b2b2] leading-6 w-5/6'>Any questions? Let us know in store at 8th floor, 379 Hudson St, New York, NY 10018 or call us on (+1) 96 716 6879</p>
                    <ul className='flex gap-5 mt-7'>
                        <NavLink to='/'>
                            <FaInstagram />
                        </NavLink>
                        <NavLink to='/'>
                            <FaFacebookF />
                        </NavLink>
                        <NavLink to='/'>
                            <FaPinterestP />
                        </NavLink>
                    </ul>
                </div>
                <div className="flex flex-col w-full md:mb-5 lg:mb-0">
                    <h1 className='mb-8 font-bold text-lg'>Newsletter</h1>
                    <ul className='gap-3 flex flex-col text-sm text-[#b2b2b2]'>
                    <input type="text" name="" id="" className='bg-transparent border-b-2 border-neutral-400 w-full pb-2  focus:outline-none focus:ring-0 transition duration-200 focus:border-coustom-purple' placeholder='email@example.com'/>
                    <button className='rounded-3xl bg-coustom-purple min-w-44 px-4 text-white w-48 h-12 font-bold hover:bg-indigo-600 transition duration-200'>SUBSCRIBE</button>
                    </ul>
                </div>
            </div>
        </div>
    )
}
