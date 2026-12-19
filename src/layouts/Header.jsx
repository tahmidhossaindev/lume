import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaRegUser } from 'react-icons/fa'
import { FaRegHeart } from 'react-icons/fa6'
import { FiMenu, FiX } from 'react-icons/fi'
import { LuShoppingBag } from 'react-icons/lu'
import Container from '../components/Container'
import Flex from '../components/Flex'
import SearchBar from '../components/common/SearchBar'
import useCartStore from '../store/useCartStore'

// Navbar links (active pill checks pathname + ?view= param)
const NAV_ITEMS = [
  { label: 'Shop', to: '/shop', key: 'shop' },
  { label: 'New in', to: '/shop?view=new-in', key: 'new-in' },
  { label: 'Collections', to: '/shop?view=collections', key: 'collections' },
  { label: 'Journal', to: '/shop?view=journal', key: 'journal' },
  { label: 'Sale', to: '/sale', key: 'sale', isSale: true },
]

const Header = () => {
  const { pathname, search } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const viewParam = new URLSearchParams(search).get('view')
  const cartCount = useCartStore((state) =>
    state.items.reduce((sum, item) => sum + item.quantity, 0)
  )

  const isNavActive = (key) => {
    if (key === 'shop') return pathname === '/shop' && !viewParam
    if (key === 'new-in') return pathname === '/shop' && viewParam === 'new-in'
    if (key === 'collections')
      return pathname === '/shop' && viewParam === 'collections'
    if (key === 'journal')
      return pathname === '/shop' && viewParam === 'journal'
    if (key === 'sale') return pathname === '/sale'
    return false
  }

  return (
    <>
      {/* top promo bar */}
      <section className="bg-[#111111] font-lume">
        <Container>
          <div className="py-2.5 sm:py-3">
            <Flex className="gap-x-2 justify-center sm:justify-between text-[12px] sm:text-[13px] font-medium text-center">
              <p className="hidden sm:block text-[#D2F25C]">EN · USD $</p>
              <p className="text-[#fff]">
                ✦ Free shipping over $75 — The Linen Edit is here ✦
              </p>
              <p className="hidden sm:block text-[#D2F25C]">
                Track order · Help
              </p>
            </Flex>
          </div>
        </Container>
      </section>

      {/* main navbar */}
      <section className="py-3.5 sm:py-4 bg-[#F4F1EA] font-lume relative z-30">
        <Container>
          <Flex className="justify-between gap-4">
            {/* logo */}
            <div className="logo font-instrument text-[34px] sm:text-[40px] leading-none text-[#111111] shrink-0">
              <Link to="/" onClick={() => setMenuOpen(false)}>
                lumé.
              </Link>
            </div>

            {/* desktop nav links */}
            <div className="menu hidden lg:block bg-white px-2 py-1.75 rounded-[99px]">
              <ul className="flex gap-x-1.5 font-medium text-[15px]">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.key)
                  return (
                    <li key={item.key}>
                      <Link
                        to={item.to}
                        className={`block py-[13px] px-[19px] rounded-[99px] ease-in-out duration-400 hover:bg-black hover:text-white ${
                          active
                            ? 'bg-black text-white'
                            : item.isSale
                              ? 'text-[#E5484D]'
                              : 'text-[#111111]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* right actions */}
            <div className="buttons">
              <Flex className="gap-x-2">
                {/* desktop search */}
                <div className="hidden lg:block">
                  <SearchBar />
                </div>

                {/* profile & wishlist (sm+ on bar, moved to menu on tiny phones) */}
                <Link
                  to="/"
                  aria-label="Profile"
                  className="hidden sm:flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400"
                >
                  <FaRegUser size={17} />
                </Link>

                <Link
                  to="/"
                  aria-label="Wishlist"
                  className="hidden sm:flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400"
                >
                  <FaRegHeart size={17} />
                </Link>

                {/* cart */}
                <div className="cart relative">
                  <Link
                    to="/cart"
                    aria-label="Shopping bag"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center justify-center w-11 h-11 lg:w-12 lg:h-12 bg-white text-[#111111] rounded-full hover:bg-black hover:text-white ease-in-out duration-400"
                  >
                    <LuShoppingBag size={18} />
                  </Link>
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-[#111111] text-white text-[11px] font-semibold pointer-events-none">
                      {cartCount}
                    </span>
                  )}
                </div>

                {/* mobile / tablet menu toggle */}
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                  className="flex lg:hidden items-center justify-center w-11 h-11 bg-[#111111] text-white rounded-full hover:bg-[#D2F25C] hover:text-[#111111] transition-colors duration-300 cursor-pointer"
                >
                  {menuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
                </button>
              </Flex>
            </div>
          </Flex>

          {/* mobile & tablet dropdown drawer */}
          <div
            className={`lg:hidden transition-all duration-300 ease-in-out ${
              menuOpen
                ? 'max-h-[600px] opacity-100 mt-4'
                : 'max-h-0 opacity-0 overflow-hidden pointer-events-none'
            }`}
          >
            <div className="bg-white rounded-3xl p-4 border border-[#E2DDD2] shadow-[0_14px_35px_rgba(17,17,17,0.08)] flex flex-col gap-4">
              {/* search inside mobile drawer */}
              <SearchBar fullWidth onNavigate={() => setMenuOpen(false)} />

              {/* nav links */}
              <ul className="flex flex-col gap-1 font-medium text-[15px]">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.key)
                  return (
                    <li key={item.key}>
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`block py-3 px-4 rounded-2xl transition-colors duration-200 ${
                          active
                            ? 'bg-[#111111] text-white'
                            : item.isSale
                              ? 'text-[#E5484D] hover:bg-[#F4F1EA]'
                              : 'text-[#111111] hover:bg-[#F4F1EA]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  )
                })}
              </ul>

              {/* quick account links on tiny phones */}
              <div className="flex sm:hidden items-center gap-2 pt-3 border-t border-[#EAE6DC]">
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#F4F1EA] py-2.5 text-[14px] font-medium text-[#111111]"
                >
                  <FaRegUser size={14} />
                  <span>Account</span>
                </Link>
                <Link
                  to="/"
                  onClick={() => setMenuOpen(false)}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#F4F1EA] py-2.5 text-[14px] font-medium text-[#111111]"
                >
                  <FaRegHeart size={14} />
                  <span>Wishlist</span>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}

export default Header
