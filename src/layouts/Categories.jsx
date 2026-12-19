import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import categoryOne from '/src/assets/categoryOne.png'
import categoryTwo from '/src/assets/categoryTwo.png'
import categoryThree from '/src/assets/categoryThree.png'

const Categories = () => {
  return (
    <section className="pt-14 sm:pt-20 lg:pt-23.75 pb-10 sm:pb-12.5 bg-[#F4F1EA]">
      <Container>
        {/* heading */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div className="heading">
              <div className="naming flex flex-col gap-y-2 sm:gap-y-3">
                <p className="uppercase font-lume font-semibold text-[#6B675F] text-[13px] sm:text-[14px]">
                  Browse
                </p>
                <h3 className="font-instrument text-[44px] sm:text-[58px] lg:text-[72px] leading-none">
                  Shop by <span className="italic">category</span>
                </h3>
              </div>
            </div>

            <Link
              to="/shop"
              className="group flex w-fit items-center gap-3 bg-[#F4F1EA] text-[#111111] text-[14px] sm:text-[15px] font-semibold rounded-full py-2 pl-5 sm:pl-6 pr-2 cursor-pointer hover:bg-[#111111] hover:text-[#D8F352] transition-colors ease-in-out duration-450 border-2 border-[#b6ae9b]"
            >
              <span>View all categories</span>
              <span className="flex items-center justify-center w-9 h-9 bg-[#D8F352] text-[#111111] rounded-full transition-colors ease-in-out duration-450">
                <FiArrowUpRight size={18} />
              </span>
            </Link>
          </div>
        </div>

        {/* category cards */}
        <div className="flex flex-col lg:flex-row justify-between gap-6 items-stretch">
          {/* left card */}
          <div className="cardOne lg:flex-1">
            <div className="imageCard hover-lift group h-full bg-white rounded-3xl sm:rounded-4xl overflow-hidden text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
              <Link to="/shop" className="block h-full">
                <Image
                  imageSrc={categoryOne}
                  imageAlt="Apparel category"
                  className="w-full h-full object-cover min-h-[340px] sm:min-h-[420px] lg:min-h-0"
                />
              </Link>

              <Link
                to="/shop"
                className="productPreview block bg-white/80 backdrop-blur-md border border-white rounded-2xl sm:rounded-3xl absolute bottom-4 left-4 right-4 lg:bottom-5 lg:left-5 lg:right-5 p-2 sm:p-2.5"
              >
                <Flex className="gap-x-3 justify-between">
                  <div className="flex items-center gap-x-3">
                    <div className="productImage bg-[#D8B696] rounded-xl w-13 h-13 sm:w-16 sm:h-16 shrink-0" />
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

          {/* middle column */}
          <div className="sectionTwo lg:flex-1 flex flex-col gap-5 sm:gap-6">
            <div className="cardTwo flex-1 min-h-0">
              <div className="imageCard hover-lift group h-full bg-white rounded-3xl sm:rounded-4xl overflow-hidden text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                <Link to="/shop" className="block h-full">
                  <Image
                    imageSrc={categoryTwo}
                    imageAlt="Accessories category"
                    className="w-full h-full object-cover"
                  />
                </Link>
              </div>
            </div>

            <div className="infoSection grid grid-cols-2 gap-4 sm:gap-5 text-[#111111] shrink-0">
              {/* new arrivals card */}
              <Link to="/shop" className="block rounded-[24px] sm:rounded-[28px] hover-lift">
                <div className="infoOne h-full p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] group bg-[#D2F25C] hover:bg-[#111111] transition-colors ease-in-out duration-400 flex flex-col justify-between">
                  <div className="text pb-5 sm:pb-6 text-[#111111] group-hover:text-white">
                    <p className="font-lume font-semibold text-[12px] sm:text-[14px] uppercase">
                      Just landed
                    </p>
                    <h3 className="font-instrument font-medium text-[32px] sm:text-[42px] leading-[1.08] tracking-[-1px] mt-1">
                      New <br /> arrivals
                    </h3>
                  </div>
                  <div className="bottom flex items-center justify-between gap-x-2">
                    <p className="font-lume font-semibold text-[13px] xl:text-[15px] whitespace-nowrap group-hover:text-white">
                      120 new styles
                    </p>
                    <span className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-[#111111] text-[#D8F352] rounded-full shrink-0 group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                      <FiArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>

              {/* gift cards card */}
              <Link to="/shop" className="block rounded-[24px] sm:rounded-[28px] hover-lift">
                <div className="infoTwo h-full p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] group bg-[#111111] hover:bg-[#D2F25C] transition-colors ease-in-out duration-400 flex flex-col justify-between">
                  <div className="text pb-5 sm:pb-6 text-white group-hover:text-[#111111]">
                    <p className="font-lume font-semibold text-[12px] sm:text-[14px] uppercase">
                      The perfect gift
                    </p>
                    <h3 className="font-instrument font-medium text-[32px] sm:text-[42px] leading-[1.08] tracking-[-1px] mt-1">
                      Gift <br /> cards
                    </h3>
                  </div>
                  <div className="bottom flex items-center justify-between gap-x-2">
                    <p className="font-lume font-semibold text-[13px] xl:text-[15px] whitespace-nowrap group-hover:text-[#111111] text-white">
                      From $25
                    </p>
                    <span className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 bg-[#D2F25C] text-[#111111] rounded-full shrink-0 group-hover:bg-[#111111] group-hover:text-[#D2F25C] transition-colors ease-in-out duration-450">
                      <FiArrowUpRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* right card */}
          <div className="cardOne lg:flex-1">
            <div className="imageCard hover-lift group h-full bg-white rounded-3xl sm:rounded-4xl overflow-hidden text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
              <Link to="/shop" className="block h-full">
                <Image
                  imageSrc={categoryThree}
                  imageAlt="Home & Living category"
                  className="w-full h-full object-cover min-h-[340px] sm:min-h-[420px] lg:min-h-0"
                />
              </Link>

              <Link
                to="/shop"
                className="productPreview block bg-white/80 backdrop-blur-md border border-white rounded-2xl sm:rounded-3xl absolute bottom-4 left-4 right-4 lg:bottom-5 lg:left-5 lg:right-5 p-2 sm:p-2.5"
              >
                <Flex className="gap-x-3 justify-between">
                  <div className="flex items-center gap-x-3">
                    <div className="productImage bg-[#D8B696] rounded-xl w-13 h-13 sm:w-16 sm:h-16 shrink-0" />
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
  )
}

export default Categories
