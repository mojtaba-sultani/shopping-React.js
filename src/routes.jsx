import BlogDetalis from "./Components/BlogDetalis/BlogDetalis.jsx";
import ModalProduct from "./Components/ModalProduct/ModalProduct.jsx";
import About from "./Pages/About/About.jsx";
import Blog from "./Pages/Blog/Blog.jsx";
import Contact from "./Pages/Contact/Contact.jsx";
import Home from "./Pages/Home/Home.jsx";
import Shop from "./Pages/shop/Shop.jsx";
import ShoppingCart from "./Pages/ShoppingCart/ShoppingCart.jsx";

let routes = [
    { path: '/', element: <Home /> },
    { path: '/shop', element: <Shop /> },
    { path: '/shop/:shopID', element: <ModalProduct /> },
    { path: '/about', element: <About /> },
    { path: '/Contact', element: <Contact /> },
    { path: '/shopping-cart', element: <ShoppingCart /> },
    { path: '/blog', element: <Blog /> },
    { path: '/blog/:blogID', element: <BlogDetalis /> }
]

export default routes;