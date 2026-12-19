import React from 'react'
import { RiTruckLine } from 'react-icons/ri'
import { MdOutlineRefresh, MdOutlineSecurity } from 'react-icons/md'
import { BiSupport } from 'react-icons/bi'
import Container from '../components/Container'

const Services = () => {
  return (
    <section className="pb-14 sm:pb-24 bg-[#F4F1EA]">
      <Container>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {/* shipping */}
          <div className="cardOne hover-lift bg-white rounded-3xl p-7 sm:p-8 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="iconPart bg-[#D2F25C] rounded-2xl p-5 mb-5 w-fit">
              <RiTruckLine className="font-bold text-[24px]" />
            </div>
            <div className="infoPart">
              <h3 className="font-lume font-semibold text-[18px] text-[#111111] mb-1.5">
                Free & fast shipping
              </h3>
              <p className="font-lume text-[#6B675F] text-[14px] leading-relaxed">
                Complimentary delivery on orders over $75, 2–4 business days.
              </p>
            </div>
          </div>

          {/* returns */}
          <div className="cardTwo hover-lift bg-white rounded-3xl p-7 sm:p-8 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="iconPart bg-[#D2F25C] rounded-2xl p-5 mb-5 w-fit">
              <MdOutlineRefresh className="font-bold text-[24px]" />
            </div>
            <div className="infoPart">
              <h3 className="font-lume font-semibold text-[18px] text-[#111111] mb-1.5">
                30-day easy returns
              </h3>
              <p className="font-lume text-[#6B675F] text-[14px] leading-relaxed">
                Changed your mind? Send it back free — no questions asked.
              </p>
            </div>
          </div>

          {/* checkout security */}
          <div className="cardThree hover-lift bg-white rounded-3xl p-7 sm:p-8 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="iconPart bg-[#D2F25C] rounded-2xl p-5 mb-5 w-fit">
              <MdOutlineSecurity className="font-bold text-[24px]" />
            </div>
            <div className="infoPart">
              <h3 className="font-lume font-semibold text-[18px] text-[#111111] mb-1.5">
                Secure checkout
              </h3>
              <p className="font-lume text-[#6B675F] text-[14px] leading-relaxed">
                Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted.
              </p>
            </div>
          </div>

          {/* customer support */}
          <div className="cardFour hover-lift bg-white rounded-3xl p-7 sm:p-8 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="iconPart bg-[#D2F25C] rounded-2xl p-5 mb-5 w-fit">
              <BiSupport className="font-bold text-[24px]" />
            </div>
            <div className="infoPart">
              <h3 className="font-lume font-semibold text-[18px] text-[#111111] mb-1.5">
                Real human support
              </h3>
              <p className="font-lume text-[#6B675F] text-[14px] leading-relaxed">
                Chat with our stylists 7 days a week, 8am–10pm.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Services
