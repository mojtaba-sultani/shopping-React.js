import React, { useContext, useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { IoSearchSharp } from "react-icons/io5";
import { MdShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { TfiMenu } from "react-icons/tfi";
import { IoCloseSharp } from "react-icons/io5";
import ProductsContext from '../../contextProduct/ContextProduct';

import FavoriteSidebar from '../Sidebar/FavoriteSidebar';
import ShoppingSidebar from '../Sidebar/ShoppingSidebar';
export default function Navbar() {
  const location = useLocation();
  const context = useContext(ProductsContext);
  const [bgDark, setBgDark] = useState(false);
  useEffect(() => {
    const scrollBg = () => {
      const threshold = window.innerHeight * 0.1;
      if (window.scrollY > threshold) {
        setBgDark(true)
      } else {
        setBgDark(false)
      }
    }
    window.addEventListener('scroll', scrollBg)
  })
  return (
    <>
      <nav className={`h-17.5 w-full p-5 shadow-lg fixed z-20 transition top-0 ${bgDark ? 'bg-dark' : 'bg-transparent'}`}>
        <div className='h-17.5 flex items-center justify-between sm:justify-around'>
          <NavLink to='/' className='text-2xl font-bold'>
            COZA STORE
          </NavLink>
          <ul className='hidden lg:flex gap-10'>
            <NavLink to='/' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == "/" ? 'text-coustom-purple' : ''}`}
            >Home</NavLink>
            <NavLink to='/shop' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == "/shop" ? 'text-coustom-purple' : ''}`}
            >Shop</NavLink>
            <NavLink to='/shopping-cart' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == '/shopping-cart' ? 'text-coustom-purple' : ''}`}
            >Shopping Cart</NavLink>
            <NavLink to='/blog' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == '/blog' ? 'text-coustom-purple' : ''}`}
            >Blog</NavLink>
            <NavLink to='/about' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == '/about' ? 'text-coustom-purple' : ''}`}
            >About</NavLink>
            <NavLink to='/contact' className={`hover:text-coustom-purple text-lg font-semibold ${location.pathname == '/contact' ? 'text-coustom-purple' : ''}`}
            >Contact</NavLink>
          </ul>
          <div className='flex items-center gap-4 sm:gap-6'>
            <button>
              <IoSearchSharp size={26} />
            </button>
            <button className='relative'>
              <span className='absolute -top-4 bg-coustom-purple  text-sm text-white px-1 rounded-sm'>{context.shoppingCart.length}</span>
              <MdShoppingCart size={26} className='hover:text-coustom-purple'
                onClick={() => context.setSideBarShoppingCart(prevShoppingCart => !prevShoppingCart)}
              />
            </button>
            <button className='relative'>
              <span className='absolute -top-4 bg-coustom-purple  text-sm text-white px-1 rounded-sm'>{context.myFavoriteUser.length}</span>
              <FaRegHeart size={26} className='hover:text-coustom-purple'
                onClick={() => context.setSideBarFavorite(prevFavorite => !prevFavorite)}
              />
            </button>
            <button className='lg:hidden'>
              <TfiMenu size={26} className='hover:text-coustom-purple' />
            </button>
          </div>
        </div>
      </nav>
      <FavoriteSidebar />
      <ShoppingSidebar/>
    </>
  )
}
