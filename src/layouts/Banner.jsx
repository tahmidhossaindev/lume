import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { FaStar } from 'react-icons/fa'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import bannerImage from '/src/assets/bannerImage.png'

const PERKS = [
  'Free shipping over $75',
  '30-day easy returns',
  'Carbon-neutral delivery',
  'Ethically made',
  'Pay in 4 interest-free',
]

const Banner = () => {
  return (
    <>
      {/* hero cards */}
      <section className="py-4 sm:py-5 bg-[#F4F1EA]">
        <Container>
          <div className="flex flex-col lg:flex-row justify-between items-stretch gap-5 lg:gap-6">
            {/* left text card */}
            <div className="card hero-enter flex-1 bg-white rounded-3xl sm:rounded-4xl p-6 sm:p-10 lg:p-12 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between">
              <div className="first flex flex-col gap-y-5 sm:gap-y-6 mb-10 lg:mb-24">
                {/* new collection badge */}
                <div className="badge w-fit bg-[#F4F1EA] rounded-[99px] flex font-lume font-medium text-[13px] sm:text-[15px] pl-1.5 pr-3 sm:pl-2 sm:pr-3.5 py-1.5 gap-x-2 items-center">
                  <div className="subBadge bg-[#D2F25C] rounded-[99px] px-2.5 py-0.5 sm:py-1 font-semibold text-[#111111]">
                    <p>NEW</p>
                  </div>
                  <p>Spring / Summer ’26 Collection</p>
                </div>

                {/* hero heading */}
                <h1 className="font-instrument text-[52px] sm:text-[72px] lg:text-[96px] tracking-[-2px] lg:tracking-[-3px] leading-[1.02]">
                  Quiet luxury, <br />
                  <span className="italic">everyday</span> wear.
                </h1>

                <p className="font-lume text-[15px] sm:text-[16px] text-[#6B675F] max-w-md">
                  Thoughtfully made essentials in natural fabrics — designed to
                  last, priced to live in. Free returns for 30 days.
                </p>

                {/* cta buttons */}
                <div className="buttons flex flex-wrap gap-3">
                  <Link
                    to="/shop"
                    className="group flex w-fit items-center gap-3 bg-[#111111] text-[#fff] text-[14px] sm:text-[15px] font-semibold rounded-full py-2 pl-5 sm:pl-6 pr-2 cursor-pointer hover:bg-[#D8F352] hover:text-[#111111] transition-colors ease-in-out duration-450"
                  >
                    <span>Shop the collection</span>
                    <span className="flex items-center justify-center w-9 h-9 bg-[#D8F352] text-[#111111] rounded-full group-hover:bg-[#111111] group-hover:text-[#D8F352] transition-colors ease-in-out duration-450">
                      <FiArrowUpRight size={18} />
                    </span>
                  </Link>

                  <Link
                    to="/shop"
                    className="group flex w-fit items-center gap-3 bg-[#fff] text-[#111111] text-[14px] sm:text-[15px] border-2 border-[#E2DDD2] font-semibold rounded-full py-2.5 px-5 sm:px-6 cursor-pointer hover:bg-[#111111] hover:text-[#D8F352] transition-colors ease-in-out duration-450"
                  >
                    Explore lookbook
                  </Link>
                </div>
              </div>

              {/* customer rating strip */}
              <div className="second">
                <div className="flex items-center gap-3 sm:gap-4 w-fit font-lume">
                  <div className="flex -space-x-3 shrink-0">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full ring-2 ring-white bg-[#a2a2a2]" />
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full ring-2 ring-white bg-[#F4F1EA]" />
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full ring-2 ring-white bg-[#a2a2a2]" />
                  </div>

                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 text-[#111111] text-xs sm:text-sm">
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                      <span className="text-xs sm:text-sm font-medium text-[#111111]">
                        4.9/5
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-neutral-500">
                      Loved by 20,000+ customers
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* right image card */}
            <div
              className="imageSection hero-enter flex-1"
              style={{ animationDelay: '120ms' }}
            >
              <div className="imageCard group h-full bg-white rounded-3xl sm:rounded-4xl overflow-hidden text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                <Link to="/shop" className="block h-full">
                  <Image
                    imageSrc={bannerImage}
                    imageAlt="Spring / Summer collection"
                    className="w-full h-full object-cover min-h-[380px] sm:min-h-[500px] lg:min-h-0"
                  />
                </Link>

                {/* discount badge */}
                <div className="discount absolute py-2.5 px-4 sm:py-4 sm:px-5 bg-[#D2F25C] rounded-2xl sm:rounded-3xl top-4 right-4 sm:top-6 sm:right-6">
                  <h2 className="font-instrument text-[34px] sm:text-[48px] leading-none font-semibold">
                    -30%
                  </h2>
                  <p className="font-lume text-[12px] sm:text-[14px] font-medium">
                    on linen essentials
                  </p>
                </div>

                {/* featured product preview */}
                <Link
                  to="/shop"
                  className="productPreview block bg-white/80 backdrop-blur-md border border-white rounded-2xl sm:rounded-3xl absolute bottom-4 left-4 right-4 sm:right-auto sm:bottom-6 sm:left-6 p-2 sm:p-2.5"
                >
                  <Flex className="gap-x-3 sm:gap-x-3.5 justify-between sm:justify-start">
                    <div className="flex items-center gap-x-3">
                      <div className="productImage bg-[#D8B696] rounded-xl w-14 h-14 sm:w-16 sm:h-16 shrink-0" />
                      <div className="info flex flex-col gap-y-0.5">
                        <p className="text-[12px] sm:text-[14px] uppercase text-[#6B675F] font-lume font-semibold">
                          Featured
                        </p>
                        <h4 className="text-[15px] sm:text-[18px] text-[#111111] font-lume font-bold">
                          Mara Leather Tote
                        </h4>
                        <p className="text-[14px] sm:text-[16px] text-[#111111] font-lume">
                          $189.00
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-center w-11 h-11 sm:w-13 sm:h-13 bg-[#D8F352] text-[#111111] rounded-full shrink-0 group-hover:bg-[#111111] group-hover:text-[#D8F352] transition-colors ease-in-out duration-450">
                      <FiArrowUpRight className="font-semibold" size={18} />
                    </div>
                  </Flex>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* perks marquee strip */}
      <section className="bg-[#D8F352] py-4 sm:py-6.25 overflow-hidden">
        <div className="animate-marquee font-lume text-[15px] sm:text-[18px] lg:text-[20px] font-semibold text-[#111111] whitespace-nowrap">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="flex items-center gap-x-6 sm:gap-x-8 pr-6 sm:pr-8"
              aria-hidden={copy === 1}
            >
              {PERKS.map((perk) => (
                <React.Fragment key={`${copy}-${perk}`}>
                  <p>{perk}</p>
                  <p>✦</p>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Banner
