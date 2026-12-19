import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import Container from '../components/Container'
import Image from '../components/common/Image'
import SaleBannerImg from '/src/assets/SaleBanner.png'

// Persist countdown end time so refreshing doesn't reset the timer
const SALE_STORAGE_KEY = 'lume_sale_end_time'
const SALE_DURATION_MS = (((2 * 24 + 14) * 60 + 36) * 60 + 9) * 1000

const getTargetTime = () => {
  const saved = Number(localStorage.getItem(SALE_STORAGE_KEY))
  if (saved && saved > Date.now()) return saved

  const nextTarget = Date.now() + SALE_DURATION_MS
  localStorage.setItem(SALE_STORAGE_KEY, String(nextTarget))
  return nextTarget
}

const getTimeLeft = (targetTime) => {
  const diff = Math.max(0, targetTime - Date.now())
  const totalSeconds = Math.floor(diff / 1000)

  return {
    days: String(Math.floor(totalSeconds / 86400)).padStart(2, '0'),
    hours: String(Math.floor((totalSeconds % 86400) / 3600)).padStart(2, '0'),
    mins: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0'),
    secs: String(totalSeconds % 60).padStart(2, '0'),
    isExpired: diff === 0,
  }
}

const SaleBanner = () => {
  const [targetTime, setTargetTime] = useState(() => getTargetTime())
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(targetTime))

  // Tick every second and restart automatically when expired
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
    <section className="bg-[#F4F1EA] pb-14 sm:pb-24">
      <Container>
        <Link to="/sale" className="block">
          <div className="group flex flex-col lg:flex-row items-stretch justify-center overflow-hidden rounded-3xl sm:rounded-4xl">
            {/* left sale content card */}
            <div className="cardPart flex-1 bg-[#111111] px-6 py-10 sm:px-12 sm:py-12 lg:px-16 lg:py-16 flex items-center">
              <div className="content w-full">
                <h3 className="font-lume font-semibold text-[#D2F25C] text-[13px] sm:text-[14px] uppercase mb-4 sm:mb-6">
                  Limited time offer
                </h3>

                <h2 className="text-white leading-[1.05] font-instrument text-[44px] sm:text-[58px] lg:text-[72px] mb-4 sm:mb-6">
                  Summer Sale — <br />
                  <span className="italic">up to 40% off</span>
                </h2>

                <p className="mb-6 text-[15px] sm:text-[18px] font-lume text-[#B7B7B7] max-w-md">
                  Our biggest markdowns of the season on accessories, bags and
                  linen essentials. While stocks last.
                </p>

                {/* countdown timer */}
                <div className="timerContainer pb-6 grid grid-cols-4 sm:flex gap-2 sm:gap-2.5 max-w-md sm:max-w-none">
                  {[
                    { value: timeLeft.days, label: 'Days' },
                    { value: timeLeft.hours, label: 'Hours' },
                    { value: timeLeft.mins, label: 'Mins' },
                    { value: timeLeft.secs, label: 'Secs' },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="bg-[#242424] rounded-[16px] sm:rounded-[20px] px-2 py-2.5 sm:px-7 border-2 border-[#3F3F3F] text-center sm:min-w-[92px]"
                    >
                      <h4 className="mb-0.5 font-instrument text-[28px] sm:text-[36px] leading-none text-white tabular-nums">
                        {unit.value}
                      </h4>
                      <p className="font-lume text-[#A7A7A7] text-[12px] sm:text-[14px] font-medium">
                        {unit.label}
                      </p>
                    </div>
                  ))}
                </div>

                {/* cta badge */}
                <span className="inline-flex items-center gap-3 bg-[#D8F352] text-[#111111] font-medium text-[14px] sm:text-[15px] rounded-full py-2 pl-6 pr-2 cursor-pointer group-hover:bg-white group-hover:text-black transition-colors hover:scale-105 ease-in-out duration-450">
                  <span>Shop the sale</span>
                  <span className="flex items-center justify-center w-9 h-9 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                    <FiArrowUpRight size={18} />
                  </span>
                </span>
              </div>
            </div>

            {/* right sale image */}
            <div className="imagePart flex-1">
              <Image
                imageSrc={SaleBannerImg}
                imageAlt="Summer sale banner"
                className="w-full h-full object-cover min-h-[260px] sm:min-h-[360px] lg:min-h-0"
              />
            </div>
          </div>
        </Link>
      </Container>
    </section>
  )
}

export default SaleBanner
