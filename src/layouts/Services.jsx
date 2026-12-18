import React from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'
import { RiTruckLine } from 'react-icons/ri'
import { MdOutlineRefresh, MdOutlineSecurity } from 'react-icons/md'
import { BiSupport } from 'react-icons/bi'

const Services = () => {
    return (
        <>
            <section className='pb-24 bg-[#F4F1EA]'>
                <Container>
                    <Flex className={"justify-between"}>


                        <div className="cardOne bg-white rounded-3xl p-9 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">

                            <div className="iconPart bg-[#D2F25C] rounded-2xl p-6 mb-5 w-fit">
                                <RiTruckLine  className='font-bold text-[24px]'/>
                            </div>


                             
                        <div className="infoPart">
                            <h3 className='font-lume font-semibold text-[18px] text-[#111111] mb-1.5'>Free & fast shipping</h3>
                            <p className='font-lume text-[#6B675F] text-[14px]'>Complimentary delivery on orders over <br /> $75, 2–4 business days.</p>
                        </div>

                        </div>


                    

                        <div className="cardTwo bg-white rounded-3xl p-9 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">

                            <div className="iconPart bg-[#D2F25C] rounded-2xl p-6 mb-5 w-fit">
                                <MdOutlineRefresh className='font-bold text-[24px]'/>
                            </div>


                             
                        <div className="infoPart">
                            <h3 className='font-lume font-semibold text-[18px] text-[#111111] mb-1.5'>30-day easy returns</h3>
                            <p className='font-lume text-[#6B675F] text-[14px]'>Changed your mind? Send it back free <br/> — no questions asked.</p>
                        </div>

                        </div>


                    

                        <div className="cardThree bg-white rounded-3xl p-9 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">

                            <div className="iconPart bg-[#D2F25C] rounded-2xl p-6 mb-5 w-fit">
                               <MdOutlineSecurity className='font-bold text-[24px]'/>
                            </div>


                             
                        <div className="infoPart">
                            <h3 className='font-lume font-semibold text-[18px] text-[#111111] mb-1.5'>Secure checkout</h3>
                            <p className='font-lume text-[#6B675F] text-[14px]'>Apple Pay, Google Pay, cards & pay-<br /> in-4 — fully encrypted.</p>
                        </div>

                        </div>


                    

                        <div className="cardFour bg-white rounded-3xl p-9 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">

                            <div className="iconPart bg-[#D2F25C] rounded-2xl p-6 mb-5 w-fit">
                               <BiSupport  className='font-bold text-[24px]'/>
                            </div>


                             
                        <div className="infoPart">
                            <h3 className='font-lume font-semibold text-[18px] text-[#111111] mb-1.5'>Real human support</h3>
                            <p className='font-lume text-[#6B675F] text-[14px]'>Chat with our stylists 7 days a week, <br /> 8am–10pm.</p>
                        </div>

                        </div>


                    


                    </Flex>
                </Container>
            </section>
        </>
    )
}

export default Services