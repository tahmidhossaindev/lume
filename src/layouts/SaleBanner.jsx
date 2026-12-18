import React, { useEffect, useState } from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'
import Image from '../components/common/Image'
import SaleBannerImg from '/src/assets/SaleBanner.png'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'

const SALE_STORAGE_KEY = 'lume_sale_end_time'
// 2 days, 14 hours, 36 mins, 9 secs (matching the design)
const SALE_DURATION_MS =
  (((2 * 24 + 14) * 60 + 36) * 60 + 9) * 1000

const getTargetTime = () => {
  const saved = Number(localStorage.getItem(SALE_STORAGE_KEY))
  if (saved && saved > Date.now()) {
    return saved
  }
  const nextTarget = Date.now() + SALE_DURATION_MS
  localStorage.setItem(SALE_STORAGE_KEY, String(nextTarget))
  return nextTarget
}

const getTimeLeft = (targetTime) => {
  const diff = Math.max(0, targetTime - Date.now())
  const totalSeconds = Math.floor(diff / 1000)

  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const mins = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60

  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    mins: String(mins).padStart(2, '0'),
    secs: String(secs).padStart(2, '0'),
    isExpired: diff === 0,
  }
}

const SaleBanner = () => {
    const [targetTime, setTargetTime] = useState(() => getTargetTime())
    const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetTime))

    useEffect(() => {
        const interval = setInterval(() => {
            const next = getTimeLeft(targetTime)
            if (next.isExpired) {
                const renewed = Date.now() + SALE_DURATION_MS
                localStorage.setItem(SALE_STORAGE_KEY, String(renewed))
                setTargetTime(renewed)
                setTimeLeft(getTimeLeft(renewed))
            } else {
                setTimeLeft(next)
            }
        }, 1000)

        return () => clearInterval(interval)
    }, [targetTime])

    return (
        <>
            <section className='bg-[#F4F1EA] pb-24'>

                <Container>
                  
                        <Link to={"/shop"}>

                          <Flex className={"group justify-center"}>
                        
                                           <div className="cardPart rounded-tl-4xl rounded-bl-4xl bg-[#111111] px-19 py-16 ">
                            <div className="content">



                                <h3 className='font-lume font-semibold text-[#D2F25C] uppercase mb-6'>Limited time offer</h3>



                                <h2 className=' text-white leading-18.5 font-instrument text-[72px] mb-6   '>Summer Sale — <br />
                                    <span className='italic'>up to 40% off</span></h2>




                                <p className='mb-6 text-[18px] font-lume text-[#B7B7B7]'>Our biggest markdowns of the season on accessories, bags<br /> and linen essentials. While stocks last.</p>

<div className="timerContainer pb-5.75 flex gap-x-2.5">
    <div className="days bg-[#242424] rounded-[20px] px-8 py-2.5 border-2 border-[#3F3F3F] text-center min-w-[96px]">
        <h4 className='mb-0.5 font-instrument text-[36px] text-white tabular-nums'>{timeLeft.days}</h4>
        <p className='mb-0.5 font-lume text-[#A7A7A7] text-[14px] font-medium'>Days</p>
    </div> 
    
    <div className="hours bg-[#242424] rounded-[20px] px-8 py-2.5 border-2 border-[#3F3F3F] text-center min-w-[96px]">
        <h4 className='mb-0.5 font-instrument text-[36px] text-white tabular-nums'>{timeLeft.hours}</h4>
        <p className='mb-0.5 font-lume text-[#A7A7A7] text-[14px] font-medium'>Hours</p>
    </div>

     
    <div className="mins bg-[#242424] rounded-[20px] px-8 py-2.5 border-2 border-[#3F3F3F] text-center min-w-[96px]">
        <h4 className='mb-0.5 font-instrument text-[36px] text-white tabular-nums'>{timeLeft.mins}</h4>
        <p className='mb-0.5 font-lume text-[#A7A7A7] text-[14px] font-medium'>Mins</p>
    </div>

     
    <div className="secs bg-[#242424] rounded-[20px] px-8 py-2.5 border-2 border-[#3F3F3F] text-center min-w-[96px]">
        <h4 className='mb-0.5 font-instrument text-[36px] text-white tabular-nums'>{timeLeft.secs}</h4>
        <p className='mb-0.5 font-lume text-[#A7A7A7] text-[14px] font-medium'>Secs</p>
    </div>

    
</div>


                                <span
                                  className="inline-flex items-center gap-3 bg-[#D8F352] text-[#111111] font-medium rounded-full py-2 pl-6 pr-2 cursor-pointer group-hover:bg-white group-hover:text-black transition-colors hover:scale-105 ease-in-out duration-450"
                                >
                                  <span>Shop the sale</span>
                                  <span className="flex items-center justify-center w-9 h-9 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                                    <FiArrowUpRight size={18} />
                                  </span>
                                </span>
                                





                            </div>
                        </div>









                        <div className="imagePart">
                            <Image imageSrc={SaleBannerImg} imageAlt={"SaleBanner.png"} className={"w-full  rounded-tr-4xl rounded-br-4xl"} />
                        </div>
                        
                        
                    </Flex>

                        </Link>
     
                </Container>

            </section>
        </>
    )
}

export default SaleBanner