import React, { useContext } from 'react'
import { FaCheckCircle, FaTimes } from 'react-icons/fa';
import ProductsContext from '../../contextProduct/ContextProduct';
export default function ShowToast({ children }) {
    const context = useContext(ProductsContext);
    return (
        <div className='w-screen h-dvh shadow-sm bg-black/50 top-0 left-0 fixed z-20'>
            <div id="toast-message-cta" className={`fixed top-1/2 left-1/2  z-30 flex justify-center items-center w-full max-w-md p-4 rounded-lg shadow-xs border border-default  transform bg-white -translate-x-1/2 -translate-y-1/2  ease-in`}>
                <div className="flex justify-center items-center flex-col">
                    <FaCheckCircle size={32} className='mt-5 text-lime-500' />
                    <div className="ms-3 font-normal">
                        <h1 className="mb-3 mt-1 font-bold text-black">{children}</h1>
                    </div>
                    <button type="button" className="hover:text-coustom-purple absolute top-2 end-2 ms-auto flex items-center justify-center text-body hover:text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded text-sm h-8 w-8 focus:outline-none" data-dismiss-target="#toast-message-cta" aria-label="Close"
                        onClick={() => context.setShowToast(false)}>
                        <FaTimes size={24} />
                    </button>
                </div>
            </div>
        </div>
    )
}
