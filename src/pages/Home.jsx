import React from 'react'
import Banner from '../layouts/Banner'
import Categories from '../layouts/Categories'
import BestSellers from '../layouts/BestSellers'
import SaleBanner from '../layouts/SaleBanner'
import Services from '../layouts/Services'

const Home = () => {
  return (
    <>
      <Banner />
      <Categories />
      <BestSellers />
      <SaleBanner />
      <Services />
    </>
  )
}

export default Home
