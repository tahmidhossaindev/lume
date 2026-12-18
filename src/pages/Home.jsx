import React from 'react'
import Banner from '../layouts/Banner'
import Categories from '../layouts/Categories'
import Services from '../layouts/Services'
import SaleBanner from '../layouts/SaleBanner'
import BestSellers from '../layouts/BestSellers'

const Home = () => {
  return (
    <>
    <Banner/>
    <Categories/>
    <BestSellers/>
    <SaleBanner/>
    <Services/>
    </>
  )
}

export default Home