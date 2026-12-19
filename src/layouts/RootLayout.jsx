import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'

// Persistent header & footer wrapper with smooth route transition
const RootLayout = () => {
  const { pathname, search } = useLocation()

  // Scroll smoothly to top when switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, search])

  return (
    <>
      <Header />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default RootLayout
