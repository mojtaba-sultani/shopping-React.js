import { React, useContext, useEffect, useState } from 'react'
import ReactDOM from 'react-dom'
import { FaTimes } from 'react-icons/fa'
import allProductData from '../../Datas/allProductsData.js';
import './ModalProduct.css';
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Thumbs, Navigation } from "swiper/modules";
import { AiOutlinePlus, AiOutlineMinus } from "react-icons/ai";
import { FaTrash } from 'react-icons/fa';
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/thumbs";
import "swiper/css/navigation";
import { useNavigate, useParams } from 'react-router';
import ShowAlert from '../ShowMessageAlert/ShowAlert.jsx';
import ProductsContext from '../../contextProduct/ContextProduct.js';
import ShowToast from '../ShowToast/ShowToast.jsx';
export default function ModalProduct() {
    const contextData = useContext(ProductsContext);
    const [thumbsSwiper] = useState(null);
    const params = useParams()
    const navigate = useNavigate()
    const [selectedSize, setsSlectedSize] = useState('')
    const [selectedColor, setsSlectedColor] = useState('')
    let detailsProduct = (allProductData.find(product => product.id == params.shopID))

    useEffect(() => {
        scrollTo(0, 0)
    })

    const onSubmitHand = (e) => {
        e.preventDefault()
        if (selectedSize == '') {
            contextData.setShowMessageSize(true)
            setTimeout(() => {
                contextData.setShowMessageSize(false)
            }, 2000);
            return false;
        } else if (selectedColor == '') {
            contextData.setShowMessageColor(true)
            setTimeout(() => {
                contextData.setShowMessageColor(false)
            }, 2000);
            return false;
        }
        let addToCart = {
            id: detailsProduct.id,
            title: detailsProduct.title,
            price: detailsProduct.price,
            details: detailsProduct.details,
            image: detailsProduct.images,
            size: selectedSize,
            color: selectedColor,
            count: 1,
            total: detailsProduct.price
        }
        let isProduct = contextData.shoppingCart.findIndex(product =>
            product.id == addToCart.id &&
            product.size == addToCart.size &&
            product.color == addToCart.color

        )
        if (isProduct == -1) {
            contextData.setTextShowToast('added to your cart')
            contextData.setShoppingCart(prev => [...prev, addToCart])
            contextData.setShowToast(true)
        }
        else {
            contextData.setShoppingCart(prev => {
                let plusCount = [...prev];
                plusCount[isProduct].count += 1
                let newCount = plusCount[isProduct].count
                contextData.setTextShowToast(`This product was previously added to your cart and increased to (${newCount}).`)
                let totalPrice = plusCount[isProduct].count * plusCount[isProduct].price;
                plusCount[isProduct].total = totalPrice
                return plusCount
            })
            contextData.setShowToast(true)
        }
        setTimeout(() => {
            contextData.setShowToast(false)
        }, 3000);
    }
    return (
        <div className='bg-white text-black p-10 mt-20 z-10'>
            <span className='flex justify-end'><FaTimes size={26} className='hover:text-coustom-purple cursor-pointer'
                onClick={() => navigate(-1)} /></span>
            <div className='flex-col md:flex-row flex justify-between gap-5 h-full'>
                <div className='w-full flex md:w-1/2'>
                    <div className="flex gap-4 h-full w-full">
                        <Swiper
                            spaceBetween={10}
                            thumbs={{
                                swiper:
                                    thumbsSwiper && !thumbsSwiper.destroyed
                                        ? thumbsSwiper
                                        : null,
                            }}
                            navigation={true}
                            modules={[FreeMode, Thumbs, Navigation]}
                            className="w-full  swiper-3"
                        >

                            <SwiperSlide>
                                <img
                                    src={detailsProduct.images}
                                    className="object-contain"
                                />
                            </SwiperSlide>
                        </Swiper>
                    </div>
                </div>
                <div className='flex gap-4 flex-col w-full'>
                    <h1 className='text-2xl font-semibold leading-9'>{detailsProduct.title}</h1>
                    <h3 className='text-lg font-medium'>${detailsProduct.price}</h3>
                    <p className='text-sm text-gray-500'>{detailsProduct.details}</p>
                    <div className='flex justify-around items-center'>
                        <form className='w-[80%] flex flex-col gap-6' onSubmit={(e) => onSubmitHand(e)}>
                            <div className='flex items-center gap-6'>
                                <span className='w-[10%]'>Size</span>
                                <select value={selectedSize} onChange={(e) => setsSlectedSize(e.target.value)} id="Sizes" className="rounded-md block w-full px-4 py-4 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
                                    <option value=''>Choose a Option</option>
                                    <option value="S"> S</option>
                                    <option value="M"> M</option>
                                    <option value="L"> L</option>
                                    <option value="XL"> XL</option>
                                </select>
                            </div>
                            <div className='flex items-center gap-6'>
                                <span className='w-[10%]'>Color</span>
                                <select value={selectedColor} onChange={(e) => setsSlectedColor(e.target.value)} id="Colors" className="rounded-md block w-full px-4 py-4 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand shadow-xs placeholder:text-body">
                                    <option value=''>Choose a Option</option>
                                    <option value="Red">Red</option>
                                    <option value="Green">Green</option>
                                    <option value="Black">Black</option>
                                    <option value="White">White</option>
                                </select>
                            </div>
                            <button
                                className="font-bold mx-auto h-12 min-w-44 bg-coustom-purple text-white rounded-lg transition duration-300 ease-in hover:bg-black">Add To cart</button>
                        </form>
                    </div>
                </div>
            </div>
            {/* ShowMessage Size */}
            {contextData.showMessageSize && (
                <ShowAlert>
                    Please select the product Size.
                </ShowAlert>
            )}
            {/* ShowMessage Size */}
            {/* ShowMessage Color */}
            {contextData.showMessageColor && (
                <ShowAlert>
                    Please select the product Color.
                </ShowAlert>
            )}
            {/* ShowMessage Color */}
            {/* ShowToast */}
            {contextData.showToast && (
                <ShowToast>
                    {contextData.textshowToast}
                </ShowToast>
            )}
            {/* ShowToast */}

        </div>
    )
}
