import React, { useContext, useMemo, useState } from 'react'
import ProductsContext from '../../contextProduct/ContextProduct'
import { FaRegHeart } from "react-icons/fa";
import Loading from '../Loading/Loading';
import { FaSearch } from "react-icons/fa";
import  {useLocation, Link} from 'react-router';
import './Products.css'

export default function Products() {
    const data = useContext(ProductsContext);
    const [dataProducts] = useState(data.datas);
    const [filterdData, setFilterdData] = useState([...data.datas]);
    const [categoryData] = useState([...data.datas]);
    const category = ['All', ...new Set(categoryData.map(item => item.category))];
    const [loading, setLoading] = useState(true);
    const location = useLocation();
    setTimeout(() => {
        setLoading(false)
    }, 1000);
    let pages;
    let itemsProduct = 8;
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = useMemo(() => {
        return Math.ceil(filterdData.length / itemsProduct)
    }, [filterdData])
    pages = Array.from(Array(totalPages).keys());
    const [inputValue, setInputValue] = useState("");
    const numberCard = useMemo(() => {
        let startIndex = (currentPage - 1) * itemsProduct;
        let endIndex = startIndex + itemsProduct;
        return filterdData.slice(startIndex, endIndex)
    }, [filterdData, currentPage])
    const newPage = (page) => {
        setLoading(true)
        setTimeout(() => {
            setLoading(false)
        }, 1000);
        setCurrentPage(page)
    }
    const searchInput = (e) => {
        const value = e.target.value;
        setInputValue(value)
        let datasFinal = [...data.datas].filter(item => {
            return item.title.toLowerCase().includes(value.toLowerCase())
        })
        setFilterdData(datasFinal)
    }
    const filterCategory = (e) => {
        const categoryText = e.target.innerText;
        if (categoryText == 'All') {
            setFilterdData(dataProducts)
            setCurrentPage(1)
        }
        else {
            let categoryList = [...data.datas].filter(item => {

                return item.category == categoryText
            })
            setFilterdData(categoryList);
            setCurrentPage(1)
        }

    }
    const likeProduct = (Products) => {
        let isUserCart = data.myFavoriteUser.some(item => item.title == Products.title)
        if (!isUserCart) {
            let newProduct = {
                id: data.myFavoriteUser.length + 1,
                category: Products.category,
                details: Products.details,
                images: Products.images,
                price: Products.price,
                title: Products.title,
            }
            data.setMyFavoriteUser([...data.myFavoriteUser, newProduct])
        }
        else {
            data.setMyFavoriteUser(prev => prev.filter(item => item.title !== Products.title))
        }
    }
    return (
        <>
            {loading ? (
                <Loading />
            ) : (
                <div className={`container mx-auto max-w-xs sm:max-w-screen-sm lg:max-w-screen-lg xl:max-w-screen-xl ${location.pathname == '/shop' ? 'mt-20' : ''}`}>
                    <div className='flex justify-between my-4 items-center flex-col lg:flex-row gap-3'>
                        <h1 className='text-2xl font-bold'>All Products</h1>
                        <ul className='flex gap-4 lg:gap-8'>
                            {category.map(item => (
                                <li className='cursor-pointer font-bold hover:text-coustom-purple'
                                    onClick={filterCategory}
                                >{item}</li>
                            ))}
                        </ul>
                        <div className="w-full lg:w-5/12">
                            <label htmlFor="search" className="block mb-2.5 text-sm font-medium text-heading sr-only ">Search</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                                    <FaSearch />
                                </div>
                                <input onChange={searchInput}
                                    value={inputValue}
                                    type="search" id="search" autoComplete='off' className=" w-full p-3 ps-9 bg-transparent rounded-md border border-neutral-800 text-heading text-sm rounded-base  placeholder:text-body" placeholder="Search" required />
                            </div>
                        </div>
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3 xl:grid-cols-4 gap-8 sm:gap-4'>
                        {numberCard.map((product, index) =>
                            <Link to={`/shop/${product.id}`} key={product.id} className='flex flex-col gap-6 border border-neutral-800 p-7 rounded-md cursor-pointer transition duration-500 hover:scale-105 hover:border-coustom-purple z-10'
                            
                            >
                                <img className='rounded-lg h-72 object-cover' src={product.images} alt={product.title} />
                                <h2 className='text-lg truncate'>{product.title}</h2>
                                <div className='flex items-center justify-between bg-neutral-800 p-2 rounded-md'>
                                    <span className='text-sm'>Categories</span>
                                    <span className='font-bold'>{product.category}</span>
                                </div>
                                <div className='flex justify-between items-center'>
                                    <p className='text-xl'>${product.price}</p>
                                    <div className='flex gap-2'>
                                        <button
                                            onClick={(e) =>{ likeProduct(product, index),e.preventDefault(),e.stopPropagation()}}
                                            className={`likeButton border border-neutral-800 px-2 py-1 rounded-md border-none hover:bg-indigo-600 transition duration-300
                                        ${data.myFavoriteUser.some(item => item.title === product.title) ? "bg-coustom-purple" : ""}
                                        `}
                                        >
                                            <FaRegHeart size={18} />
                                        </button>
                                    </div>
                                </div>
                            </Link>
                        )}
                    </div>
                    <ul className='flex gap-4 justify-center my-4'>
                        {pages.map(page => (
                            <li className={`flex text-xl px-3 cursor-pointer py-1 rounded-full hover:bg-coustom-purple transition duration-300 ${currentPage === page + 1 ? 'bg-coustom-purple' : ''}`}
                                onClick={() => newPage(page + 1)}
                            >{page + 1}</li>
                        ))}
                    </ul>
                </div>
            )}
        </>
    )
}
