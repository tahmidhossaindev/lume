import React from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { FaStar } from "react-icons/fa";
import Image from '../components/common/Image'
import bannerImage from '/src/assets/bannerImage.png'

const Banner = () => {
    return (
        <>
            <section className='py-5 bg-[#F4F1EA]'>
                <Container>
{/* cards */}

                    <Flex className={"justify-between"}>
                        <div className="card bg-white rounded-4xl p-12 text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
                            <div className="first flex flex-col gap-y-6 mb-31.25 mr-2.5">
                                <div className="badge w-fit bg-[#F4F1EA] rounded-[99px] flex font-lume font-medium pl-2 pr-3.5 py-1.5 gap-x-2 items-center">
                                    <div className="subBadge bg-[#D2F25C] rounded-[99px] px-2.5 py-1 font-semibold text-[#111111]">
                                        <p>NEW</p>
                                    </div>
                                    <p>Spring / Summer ’26 Collection</p>
                                </div>

                                <h1 className='font-instrument text-[96px] tracking-[-3px] leading-25'>Quiet luxury, <br></br>
                                    <span className="italic">
                                        everyday</span> wear.</h1>

                                <p className='font-lume text-[#6B675F]'>Thoughtfully made essentials in natural fabrics — designed <br /> to last, priced to live in. Free returns for 30 days.</p>

                                <div className="buttons flex gap-x-3">
                                    <Link to={"/shop"} className="group flex w-fit items-center gap-3 bg-[#111111] text-[#fff] font-semibold rounded-full py-2 pl-6 pr-2 cursor-pointer hover:bg-[#D8F352] hover:text-[#111111] transition-colors  ease-in-out duration-450"
                                    > <span>Shop the collection</span>
                                        <span className="flex items-center justify-center w-9 h-9 bg-[#D8F352] text-[#111111] rounded-full group-hover:bg-[#111111] group-hover:text-[#D8F352] transition-colors ease-in-out duration-450">
                                            <FiArrowUpRight size={18} />
                                        </span></Link>

                                    <Link to={"/shop"} className="group flex w-fit items-center gap-3 bg-[#fff] text-[#111111] border-2 border-[#E2DDD2] font-semibold rounded-full py-2 px-6 cursor-pointer hover:bg-[#111111] hover:text-[#D8F352] transition-colors  ease-in-out duration-450"
                                    > Explore lookbook
                                    </Link>



                                </div>

                            </div>

                            <div className="second">
                                <div className="flex items-center gap-4 w-fit font-lume">
                                    {/* Overlapping Avatars */}
                                    <div className="flex -space-x-3">
                                        <div className="1 w-11 h-11 rounded-full object-cover ring-2 ring-white bg-[#a2a2a2]"></div>
                                        <div className="2 w-11 h-11 rounded-full object-cover ring-2 ring-white  bg-[#F4F1EA]"></div>
                                        <div className="3 w-11 h-11 rounded-full object-cover ring-2 ring-white bg-[#a2a2a2]"></div>

                                    </div>

                                    {/* Rating & Text */}
                                    <div className="flex flex-col">
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-1 text-[#111111] text-sm">
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                                <FaStar />
                                            </div>
                                            <span className="text-sm font-medium text-[#111111]">4.9/5</span>
                                        </div>
                                        <p className="text-sm text-neutral-500">Loved by 20,000+ customers</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="imageSection">
                            <div className="imageCard group bg-white rounded-4xl  text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                                <Link to={"/shop"}> <Image imageSrc={bannerImage} className={"w-full rounded-4xl"} /></Link>

                                <div className="discount absolute py-4 px-5 bg-[#D2F25C] rounded-3xl top-6 right-6">
                                    <h2 className='font-instrument text-[48px] font-semibold'>-30%</h2>
                                    <p className='font-lume font-medium'>on linen essentials</p>
                                </div>

                                <Link to={"/shop"} className="productPreview block bg-white/80 backdrop-blur-md border border-white rounded-3xl absolute bottom-6 left-6 p-2.5">
                        <Flex className={"gap-x-3.5"}>
        
        
            <div className="productImage bg-[#D8B696] rounded-xl p-8"></div>

<div className="info flex flex-col gap-y-.5">

    <p className='text-[16px] uppercase text-[#6B675F] font-lume font-semibold'>Featured</p>
    <h4 className='text-[18px] text-[#111111] font-lume font-bold'>Mara Leather Tote</h4>
    <p className='text-[16px] text-[#111111] font-lume'>$189.00</p>
</div>

 <div className="flex items-center justify-center w-13 h-13 bg-[#D8F352] text-[#111111] rounded-full group-hover:bg-[#111111] group-hover:text-[#D8F352] transition-colors ease-in-out duration-450">
                                            <FiArrowUpRight className='font-semibold' size={18} />
                                        </div>


                        </Flex>
                                </Link>


                            </div>
                        </div>

                    </Flex>


                
                </Container>
            </section>





<section className='bg-[#D8F352] py-6.25'>

<Container>
<Flex className={"gap-x-[32px] font-lume text-[20px] font-semibold"}>
    
        <p>Free shipping over $75</p>
        <p>✦</p>
        <p>30-day easy returns</p>
        <p>✦</p>
        <p>Carbon-neutral delivery</p>
        <p>✦</p>
        <p>Ethically made</p>
        <p>✦</p>
        <p>Pay in 4 interest-free</p>

</Flex>
</Container>

</section>


        </>
    )
}

export default Banner