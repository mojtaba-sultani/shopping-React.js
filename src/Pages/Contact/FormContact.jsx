import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import { MdPhoneInTalk } from "react-icons/md";
import { HiSupport } from "react-icons/hi";
export default function FormContact() {
    return (
        <div className='container flex flex-col lg:flex-row justify-center w-full mx-auto max-w-[1280px] my-[104px] px-8 lg:px-0 '>
            <div className='flex-col border border-gray-300 px-4 py-14 text-center md:p-[70px] w-full lg:w-1/2'>
                <h1 className='text-2xl lg:text-3xl mb-7 font-bold whitespace-nowrap'>Send Us A Message</h1>
                <form className='flex flex-col gap-8'>
                    <label for="" className='w-full relative'>
                        <span className='absolute top-1/2 transform translate-x-2/4 -translate-y-2/4'>
                            <MdEmail size={22} />
                        </span>
                        <input type="email" name="" id="" className='w-full bg-transparent ps-12 pe-[60px] h-12 border border-gray-300 focus:outline-none focus:border-coustom-purple transition duration-500' />
                    </label>
                    <textarea className='resize-none min-h-[119px] py-6 px-7 w-full border border-gray-300 bg-transparent' name="" id="" placeholder='How Can We Help?'></textarea>
                    <button className='font-bold py-4 rounded-full bg-[#222222] text-white hover:bg-coustom-purple transition duration-300 ease-in'>Submit</button>
                </form>
            </div>
            <div className='flex flex-col border border-gray-300 px-4 py-14 md:p-[93px] w-full lg:w-1/2'>
                <ul className='flex flex-col gap-5'>
                    <li className='flex flex-col gap-4'>
                        <div className='flex gap-2 items-center'>
                            <FaLocationDot size={20} />
                            <h1 className='text-xl font-bold'>Address</h1>

                        </div>
                        <p className='leading-6 text-gray-500'>Coza Store Center 8th floor, 379 Hudson St, New York, NY 10018 US</p>
                    </li>
                    <li className='flex flex-col gap-4'>
                        <div className='flex gap-2 items-center'>
                            <MdPhoneInTalk size={20} />
                            <h1 className='text-lg'>Lets Talk</h1>
                        </div>
                        <a href="tel:+1 800 1236879" className='hover:text-coustom-purple text-gray-500'>+1 800 1236879</a>
                    </li>
                    <li className='flex flex-col gap-4'>
                        <div className='flex gap-2 items-center'>
                            <HiSupport size={20} />
                            <h1 className='text-lg font-bold '>Sale Support</h1>
                        </div>
                        <a href="mailto:contact@example.com" className='text-gray-500 hover:text-coustom-purple'>contact@example.com</a>
                    </li>
                </ul>
            </div>
        </div>
    )
}
