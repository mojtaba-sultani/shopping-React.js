import React, { useContext } from 'react'
import ProductsContext from '../../contextProduct/ContextProduct'
import { FaTimes } from 'react-icons/fa';
import { FaTrash } from 'react-icons/fa';
export default function FavoriteSidebar() {
    const context = useContext(ProductsContext)
    const deleteProduct = (product) => {
        context.setMyFavoriteUser(prev => prev.filter(item => item.id !== product.id))
    }
    return (
        <div className={`sideBar-wapper z-30 bg-white text-black w-full sm:w-1/2 lg:w-1/3 xl:w-1/4  fixed  h-dvh overflow-y-auto gap-y-4 transition duration-500 ease-in flex flex-col right-0  ${context.sideBarFavorite ? "transform opacity-100 translate-x-0" : "opacity-0 transform translate-x-full"}`}>
            <div className='bg-white w-full fixed top-0 p-4 shadow-md '>
                <FaTimes className='hover:text-coustom-purple cursor-pointer' size={26}
                    onClick={() => context.setSideBarFavorite(prevFavorite => !prevFavorite)}
                />
            </div>
            {context.myFavoriteUser.map(item =>
                <div className='relative top-[12%]'>
                    <div key={item.id} className='flex flex-col border border-neutral-300 w-11/12 mx-auto rounded-md  p-7 gap-4'>
                        <img className='rounded-2xl h-72 object-fill' src={item.images} alt={item.title} />
                        <h2 className='text-lg truncate'>{item.title}</h2>
                        <div className='flex items-center justify-between bg-neutral-200 p-2 rounded-md'>
                            <span className='text-sm'>Categories</span>
                            <span className='font-bold'>{item.category}</span>
                        </div>
                        <div className='flex justify-between items-center'>
                            <p className='text-xl'>${item.price}</p>
                            <div className='flex gap-2'>
                                <button className={`deleteBtn border p-2 rounded-md border-none bg-coustom-purple transition duration-300 hover:bg-black`}
                                    onClick={() => deleteProduct(item)}
                                >
                                    <FaTrash className='text-white' size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
