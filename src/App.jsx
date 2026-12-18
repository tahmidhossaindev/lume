import React from 'react'
 import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import RootLayout from './layouts/RootLayout'
import Error from './pages/Error'


function App()  {
  return (
      <Routes>
      <Route path="/" element={<RootLayout/>}>
        <Route index element={<Home/>} />          
        <Route path="shop" element={<Shop/>} />
        <Route path="product/:id" element={<ProductDetails/>} />
        <Route path="cart" element={<Cart/>} />
        <Route path="checkout" element={<Checkout/>} />
        {/* <Route path="about" element={<About />} />  */}
        <Route path="*" element={<Error/>} /> 
      </Route>
    </Routes>
  )
}

export default App