import React, { useContext } from 'react'
import { FaExclamationTriangle } from 'react-icons/fa'
import { FaTimes } from 'react-icons/fa'
import ProductsContext from '../../contextProduct/ContextProduct'
export default function ShowAlert({ children }) {
    const contextData = useContext(ProductsContext)
    return (
        <div className='w-full flex justify-end fixed bottom-4 right-3'>
            <div id="toast-default" className="z-10 bg-coustom-purple flex items-center w-full max-w-xs p-4  rounded-md text-white font-semibold shadow-xs border border-default" role="alert">
                <FaExclamationTriangle size={20} />
                <div className="text-sm  ps-3.5">{children}</div>
                <button type="button" className="ms-auto flex items-center justify-center text-body hover:text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded text-sm h-8 w-8 focus:outline-none" data-dismiss-target="#toast-default" aria-label="Close"
                    onClick={() => { contextData.setShowMessageSize(false); contextData.setShowMessageColor(false) }}>
                    <FaTimes size={20} />
                </button>
            </div>
        </div>
    )
}
