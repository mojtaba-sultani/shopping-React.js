import { React, useContext } from 'react'
import ProductsContext from '../../contextProduct/ContextProduct'
import { FaTimes } from 'react-icons/fa';
import { Link } from 'react-router';
export default function ShoppingSidebar() {
    const context = useContext(ProductsContext);
    return (
        <div className={` sideBar-wapper z-30 bg-white text-black w-full sm:w-1/2 lg:w-1/3 xl:w-1/4  fixed top-0  h-dvh overflow-y-auto gap-y-4 transition duration-500 ease-in flex flex-col right-0  ${context.sideBarShoppingCart ? "transform opacity-100 translate-x-0" : "opacity-0 transform translate-x-full"}`}>
            <div className='bg-white w-full fixed top-0 p-4 shadow-md flex justify-between items-center z-20'>
                <h1 className='font-bold text-lg'>Your Cart</h1>
                <FaTimes className='hover:text-coustom-purple cursor-pointer' size={26}
                    onClick={() => context.setSideBarShoppingCart(prevShoppingCart => !prevShoppingCart)}
                />
            </div>
            <div className='overflow-y-auto h-4/5 flex flex-col gap-3 my-4 z-10'>
                {context.shoppingCart.map(item =>
                    <div className='relative top-[12%]'>
                        <div key={item.id} className='flex flex-col border border-neutral-300 w-11/12 mx-auto rounded-md  p-3'>
                            <div className='flex flex-row gap-3'>
                                <img className='rounded-md h-72 object-fill w-full max-w-24 max-h-24' src={item.image} alt={item.title} />
                                <div className='flex flex-col justify-between'>
                                    <h2 className='text-xl truncate font-semibold'>{item.title}</h2>
                                    <div className='flex justify-between items-center text-base'>
                                        <span>Color: {item.color}</span>
                                        <span>Size: {item.size}</span>
                                    </div>
                                    <div className='flex' id='price'>
                                        <p className='text-xl text-gray-400'>{item.count} x ${item.price}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='p-4 flex flex-col'>
            {context.shoppingCart.map(item=>(

                <h1 className='text-lg font-medium'>Total : ${item.total}</h1>
            ))}
                <div className='flex items-center justify-around mt-5'>
                    <Link to="/shopping-cart" className='min-w-20 w-36  bg-[#222222] text-white rounded-3xl px-4 h-10 flex items-center justify-center transition duration-500 hover:bg-coustom-purple'>Check Out</Link>
                </div>
            </div>
        </div>
    )
}
