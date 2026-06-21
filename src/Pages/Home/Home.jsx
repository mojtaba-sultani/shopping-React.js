// import { useState, useEffect } from "react"
import React from 'react'
import Products from '../../Components/Products/Products'
import SwiperSlider from '../../Components/SwiperSlider/SwiperSlider'

export default function Home() {
  return (
    <>
      <SwiperSlider />
      <Products />
    </>
  )
}
