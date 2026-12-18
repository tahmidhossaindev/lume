import React from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'
import { Link, NavLink } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { FaRegUser } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import { LuShoppingBag } from "react-icons/lu";
import useCartStore from '../store/useCartStore'

const Header = () => {
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  )
  return (
<>
<section className="bg-[#111111] font-lume ">
    <Container>
        <div className="py-3">
            <Flex className={"gap-x-2 justify-between text-[13px] font-medium"}>
         <p className="text-[#D2F25C]">EN · USD $</p>
         <p className="text-[#fff]">✦ Free shipping on orders over $75 — The Linen Edit is here ✦</p>
         <p className="text-[#D2F25C]">Track order · Help</p>
            </Flex>
        </div>
    </Container>
</section>

<section className="py-4 bg-[#F4F1EA] font-lume">
    <Container>
         <Flex className={"justify-between"}>
            <div className="logo font-instrument text-[40px] text-[#111111]"><Link to={"/"}>lumé.</Link></div>
            <div className="menu bg-white px-2 py-1.75 rounded-[99px]">
                <ul className='flex gap-x-1.5 font-medium text-[15px]'>
                <li><NavLink to="/shop" className={({ isActive }) => `block py-[13px] px-[19px] rounded-[99px] ease-in-out duration-400 hover:bg-black hover:text-white ${isActive ? 'bg-black text-white' : ''}`}>Shop</NavLink></li>
                <Link to={"/"}><li className='py-[13px] px-[19px] hover:bg-black hover:text-white rounded-[99px] ease-in-out duration-400'>New in</li></Link>
                <Link to={"/"}><li className='py-3.25 px-4.75 hover:bg-black hover:text-white rounded-[99px] ease-in-out duration-400'>Collections</li></Link>
                <Link to={"/"}><li className='py-3.25 px-4.75 hover:bg-black hover:text-white rounded-[99px] ease-in-out duration-400'>Journal</li></Link>
                <Link to={"/"}><li className=' text-[#E5484D] py-[13px] px-[19px] hover:bg-black hover:text-white rounded-[99px] ease-in-out duration-400'>Sale</li></Link>
                </ul></div>
            <div className="buttons">
                <Flex className={"gap-x-2"}>


                    <div className="search text-[#6B675F] relative">
                     <FiSearch  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                     
                     <input type="search" className="bg-white rounded-[99px] border border-[#E2DDD2] focus:outline-none py-3.75 pl-11 pr-5" placeholder="Search products..." />
                    </div>

<div className="profile">
  <Link to="/" className="flex items-center justify-center w-12 h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400">
    <FaRegUser size={18} />
  </Link>
</div>
                    <div className="wishlist">
                         <Link to="/" className="flex items-center justify-center w-12 h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400">
    <FaRegHeart size={18} />
  </Link>
                    </div>
                    <div className="cart relative">
                         <Link to="/cart" className="flex items-center justify-center w-12 h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400">
    <LuShoppingBag size={18} />
  </Link>
  {cartCount > 0 && (
    <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#111111] text-white text-[11px] font-semibold pointer-events-none">
      {cartCount}
    </span>
  )}
                    </div>
                </Flex>
            </div>
         </Flex>
    </Container>
</section>
</>
  )
}

export default Header