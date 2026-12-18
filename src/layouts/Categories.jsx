import React from 'react'
import Container from '../components/Container'
import { Link } from 'react-router-dom'
import Flex from '../components/Flex'
import { FiArrowUpRight } from 'react-icons/fi'
import Image from '../components/common/Image'
import bannerImage from '/src/assets/bannerImage.png'
import categoryOne from '/src/assets/categoryOne.png'
import categoryTwo from '/src/assets/categoryTwo.png'
import categoryThree from '/src/assets/categoryThree.png'

const Categories = () => {
  return (
   <>
   <section className='pt-23.75 pb-12.5 bg-[#F4F1EA]'>
        <Container>


    {/* heading  */}
    <div className="mb-10"> <Flex className={"justify-between items-end"}>
<div className="heading ">
                <div className="naming flex flex-col gap-y-3">
                        <p className='uppercase font-lume font-semibold text-[#6B675F] text-[14px]'>Browse</p>
                        <h3 className='font-instrument text-[72px]'>Shop by <span className='italic'>category</span></h3>
                </div>


            </div>

  <Link to={"/shop"} className="group flex w-fit items-center gap-3 bg-[#F4F1EA] text-[#111111] font-semibold rounded-full py-2 pl-6 pr-2 cursor-pointer hover:bg-[#111111] hover:text-[#D8F352] transition-colors  ease-in-out duration-450 border-2 border-[#b6ae9b]"
                                    > <span>View all categories</span>
                                        <span className="flex items-center justify-center w-9 h-9 bg-[#D8F352] text-[#111111] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                                            <FiArrowUpRight size={18} />
                                        </span></Link>


            </Flex>
</div>
           

            <Flex className={"justify-between"}>
    
        <div className="cardOne">
                            <div className="imageCard group bg-white rounded-4xl  text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                                <Link to={"/shop"}> <Image imageSrc={categoryOne} className={"w-full rounded-4xl"} /></Link>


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

                        <div className="sectionTwo flex flex-col justify-between gap-7">

                            <div className="cardTwo">
                                 <div className="imageCard group bg-white rounded-4xl  text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                                <Link to={"/shop"}> <Image imageSrc={categoryTwo} className={"w-full l-full rounded-4xl"} /></Link>
                            </div>
                            </div>

                            <div className="infoSection flex justify-between text-[#111111]">
                                




                              <Link to={"/shop"}>
                              
                              
                               <div className="infoOne p-7 rounded-[28px] group bg-[#D2F25C] hover:bg-[#111111] ease-in-out duration-400">
                                        <div className="text pb-6 text-[#111111] group-hover:text-white">
                                            <p className='font-lume font-semibold text-[16px] uppercase'>Just landed</p>
                                            <h3 className='font-instrument font-medium text-[44px] leading-13 tracking-[-1] '>New <br/> arrivals</h3>
                                        </div>

<div className="bottom flex items-center gap-x-2.5">
    <p className='font-lume font-semibold text-[16px] group-hover:text-white'>120 new styles</p>
     <span className="flex items-center justify-center w-11 h-11 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                                            <FiArrowUpRight size={18} />
                                        </span>
</div>

                                </div>
                                
                                
                                </Link>  





                                
                              <Link to={"/shop"}>
                              
                              
                               <div className="infoTwo p-7 rounded-[28px] group bg-[#111111] hover:bg-[#D2F25C] ease-in-out duration-400">
                                        <div className="text pb-6 text-white group-hover:text-[#111111]">
                                            <p className='font-lume font-semibold text-[16px] uppercase'>The perfect gift</p>
                                            <h3 className='font-instrument font-medium text-[44px] leading-13 tracking-[-1] '>Gift
<br/> cards</h3>
                                        </div>

<div className="bottom flex items-center gap-x-2.5">
    <p className='font-lume font-semibold text-[16px] group-hover:text-[#111111] text-white'>From $25</p>
     <span className="flex items-center justify-center w-11 h-11 bg-[#D2F25C] text-[#111111] rounded-full group-hover:bg-[#111111] group-hover:text-[#D2F25C] transition-colors ease-in-out duration-450">
                                            <FiArrowUpRight size={18} />
                                        </span>
</div>

                                </div>
                                
                                
                                </Link>  



                            </div>
                        </div>




                              
        <div className="cardOne">
                            <div className="imageCard group bg-white rounded-4xl  text-[#111111] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative">
                                <Link to={"/shop"}> <Image imageSrc={categoryThree} className={"w-full rounded-4xl"} /></Link>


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
   </>
  )
}

export default Categories