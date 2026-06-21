import { useRoutes } from 'react-router-dom'
import './App.css'
import './index.css'
import Navbar from './Components/Navbar/Navbar.jsx'
import routes from './routes.jsx'
import ProductsContext from './contextProduct/ContextProduct.js'
import { useState } from 'react'
import Footer from './Components/Footer/Footer.jsx'
import dataProducts from './Datas/allProductsData.js'
import sliders from './Datas/sliders.js'
import ModalProduct from './Components/ModalProduct/ModalProduct.jsx'

function App() {
  let router = useRoutes(routes)
  const [datas, setData] = useState(dataProducts);
  const [sliderData, setSliderData] = useState(sliders);
  const [myFavoriteUser, setMyFavoriteUser] = useState([]);
  const [sideBarFavorite, setSideBarFavorite] = useState(false);
  const [sideBarShoppingCart, setSideBarShoppingCart] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [detailsProduct, setDetailsProduct] = useState([]);
  const [showMessageSize, setShowMessageSize] = useState(false)
  const [showMessageColor, setShowMessageColor] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [textshowToast, setTextShowToast] = useState('');
  const [shoppingCart, setShoppingCart] = useState([]);
  return (
    <ProductsContext.Provider
      value={{
        datas,
        setData,
        sliderData,
        setSliderData,
        myFavoriteUser,
        setMyFavoriteUser,
        sideBarFavorite,
        setSideBarFavorite,
        showModal,
        setShowModal,
        detailsProduct,
        setDetailsProduct,
        showMessageSize,
        setShowMessageSize,
        showMessageColor,
        setShowMessageColor,
        shoppingCart,
        setShoppingCart,
        showToast,
        setShowToast,
        setTextShowToast,
        textshowToast,
        sideBarShoppingCart,
        setSideBarShoppingCart
      }}
    >
      <Navbar />
      <main className='w-full'>
        {router}
      </main>
      <Footer />
    </ProductsContext.Provider>
  )
}

export default App
