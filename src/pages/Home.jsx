import React from 'react'
import Reveal from '../components/common/Reveal'
import Banner from '../layouts/Banner'
import Categories from '../layouts/Categories'
import BestSellers from '../layouts/BestSellers'
import SaleBanner from '../layouts/SaleBanner'
import Services from '../layouts/Services'

const Home = () => {
  return (
    <>
      <Banner />
      <Reveal>
        <Categories />
      </Reveal>
      <Reveal delay={60}>
        <BestSellers />
      </Reveal>
      <Reveal>
        <SaleBanner />
      </Reveal>
      <Reveal>
        <Services />
      </Reveal>
    </>
  )
}

export default Home
