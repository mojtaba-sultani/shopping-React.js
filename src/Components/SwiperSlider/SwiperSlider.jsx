import React, { useContext, useState } from 'react'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './SwiperSlider.css';

import { Parallax, EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules';
import Loading from '../Loading/Loading';
import ProductsContext from '../../contextProduct/ContextProduct';
import { Link } from 'react-router';
export default function SwiperSlider() {
    const silderItem =useContext(ProductsContext);
    const [loading,setLoading]=useState(true);
    setTimeout(() => {
        setLoading(false)
    }, 1000);
    return (
        <>
        {loading ? (
           <Loading/>
        ):(

            <Swiper
                style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff',
                }}
                speed={600}
                parallax={true}
                autoplay={true}
                pagination={{
                    clickable: true,
                }}
                navigation={true}
                modules={[Parallax, Pagination, Navigation,Autoplay]}
                className="mySwiper"
            >
            {silderItem.sliderData.map((item=>
            
                <SwiperSlide>
                <img src={item.images} alt="" className='object-cover parallax-img' />
                <div className='relative z-50   bottom-0 w-96 whitespace-break-spaces top-[60%] left-[5%]'>
                <h2 data-swiper-parallax="-300" className='text-4xl lg:text-6xl font-bold text-black'>{item.title}</h2>
                <Link to='/shop' className='absolute top-[70%] w-40 text-center h-12 bg-coustom-purple px-4 py-2 font-bold hover:bg-black transition duration-300 ease-in rounded-full  mt-6'>Shop Now</Link>
                </div>
                </SwiperSlide>
            ))}
            </Swiper>
        )}
        </>
    )
}
