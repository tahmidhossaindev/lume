import React from 'react'
import Container from '../components/Container'
import Flex from '../components/Flex'
import { FiArrowUpRight } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { FaInstagram, FaPinterest, FaTiktok, FaYoutube } from 'react-icons/fa'

const Footer = () => {
  return (
    <>
        <section className='bg-[#111111]  rounded-t-[40px]'>
    <Container>
        <div className="first py-20  border-b border-[#2E2E2E]">
            <div className={"flex justify-between items-end"}>
                <div className="promo">
                    <h2 className='font-instrument text-white text-[72px] '>Join the lumé club,<br />
<span className='italic'>get 15% off.</span></h2>
<p className='font-lume text-[#ACACAC] text-[18px]'>Early access to drops, members-only sales and styling notes. No spam, ever.</p>
                </div>
               <div className="subs">
  <div className="email flex items-center justify-between w-full max-w-150 bg-[#242424] border border-[#474747] rounded-full p-1.5 pl-7 mb-3">
    <input
      type="email"
      placeholder="Enter your email address"
      className="flex-1 bg-transparent font-lume text-[16px] text-white placeholder:text-[#9C9C9C] focus:outline-none pr-10"
    />
   <button
  type="submit"
  className="group flex items-center gap-3 bg-[#D8F352] text-[#111111] font-medium rounded-full py-2 pl-6 pr-2 cursor-pointer hover:bg-[#111111] hover:text-white transition-colors  hover:scale-105 ease-in-out duration-450"
>
  <span>Subscribe</span>
  <span className="flex items-center justify-center w-9 h-9 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
    <FiArrowUpRight size={18} />
  </span>
</button>

  </div>
  <p className='text-[#7C7C7C] font-lume text-[14px]'>By subscribing you agree to our Privacy Policy.</p>
</div>
            </div>
        </div>

        <div className="second py-13.75 border-b border-[#2E2E2E]">
            <Flex className={"justify-between items-start"}>

                <div className="firstcolumn ">
                    <div className="logo"><h3 className='font-instrument text-[40px] text-white '>lumé.</h3></div>
                    <p className='font-lume text-[16px] text-[#ACACAC] my-5'>Considered essentials for modern living. <br></br> Designed in Copenhagen, made responsibly.</p>
    <div className="socials flex gap-x-3.75">

    <Link to={"/"} target='blank'><div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 font-semibold font-lume py-5 px-5 hover:text-[20px] hover:scale-105"><FaInstagram/></div></Link>

    
    <Link to={"/"} target='blank'><div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 font-semibold font-lume py-5 px-5 hover:text-[20px] hover:scale-105"><FaTiktok /></div></Link>

    
    <Link to={"/"} target='blank'><div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 font-semibold font-lume py-5 px-5 hover:text-[20px] hover:scale-105"><FaPinterest /></div></Link>

    
    <Link to={"https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1"} target='blank'><div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 font-semibold font-lume py-5 px-5 hover:text-[20px] hover:scale-105"><FaYoutube /></div></Link>

    
    </div>
                </div> 

                <div className="secondColumn">
                   <h3 className='font-semibold font-lume text-[14px] text-[#888888] uppercase mb-3.5'>Shop</h3>
                   <ul className='flex flex-col gap-3.5'>

                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>New arrivals</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Apparel</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Accessories</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Home & Living</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Gift cards</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Sale</li></Link>

                   </ul>
                </div>
                
                <div className="thirdColumn">
                   <h3 className='font-semibold font-lume text-[14px] text-[#888888] uppercase mb-3.5'>Help</h3>
                   <ul className='flex flex-col gap-3.5'>

                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Order tracking</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Shipping & delivery</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Returns & exchanges</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Size guide</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>FAQ</li></Link>
  


                   </ul>
                </div>
                
                <div className="fourthColumn">
                   <h3 className='font-semibold font-lume text-[14px] text-[#888888] uppercase mb-3.5'>company</h3>
                   <ul className='flex flex-col gap-3.5'>

                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>About lumé</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Sustainability</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Journal</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Careers</li></Link>
  
                    <Link to={"/"}><li className='font-lume text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[17px]'>Contact</li></Link>
  


                   </ul>
                </div>
                  
                <div className="fifthColumn">
                   <h3 className='font-semibold font-lume text-[14px] text-[#888888] uppercase mb-3.5'>get in touch</h3>
                   <ul className='flex flex-col gap-3.5'>

                    <li className='font-lume font-semibold text-[18px] text-white hover:text-[#D8F352] ease-in-out duration-450 hover:text-[19px]'><a href="mailto:se9k@gmail.com"><h2>se9k@gmail.com</h2></a></li>    
                    
                    <li className='font-lume font-semibold text-[18px] text-[#C3C3C3] hover:text-[#D8F352] ease-in-out duration-450 hover:text-[19px]'><a href="tel:+1 (555) 014-2026"><h2>+1 (555) 014-2026</h2></a></li>
  
                    
  
                    <li className='font-lume text-[14px] text-[#888888]'>Mon–Sun · 8am–10pm</li>

                   </ul>
                </div>
                
            </Flex>
        </div>

        <div className="third py-13.75">
  <div className="watermark text-[#949494] font-lume text-[16px]">
            <Flex className={"justify-between"}>
                <div className="firstrow flex gap-x-2">
                   <p>© 2026 lumé Studio. All rights reserved.</p>
                   <div className="links flex gap-x-2">
                    <Link to={"/"} className='hover:text-[#D8F352] hover:text-[17px] ease-in-out duration-400'>Privacy</Link>
                    <p>·</p>
                    <Link to={"/"} className='hover:text-[#D8F352] hover:text-[17px] ease-in-out duration-400'>Terms</Link>
                    <p>·</p>
                    <Link to={"/"} className='hover:text-[#D8F352] hover:text-[17px] ease-in-out duration-400'>Cookies</Link>
                   </div>
                </div>

                <div className="paymentMethods flex gap-x-1.75">

<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>VISA</p></div>


<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>Mastercard</p></div>

<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>Amex</p></div>

<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>Apple Pay</p></div>

<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>G Pay</p></div>

<div className="slot bg-[#282828] py-2.25 px-3 rounded-xl text-white font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"><p>PayPal</p></div>

                </div>

                
            </Flex>
        </div>
        </div>
      
      <div className="fourth logo"></div>
    <div className="w-full h-75 overflow-hidden flex justify-center">
  <h2 className="text-[#D4F354] text-[360px] leading-none tracking-tight select-none translate-y-4 font-instrument">
    lumé.
  </h2>
</div>
    </Container>
    </section>
    </>
  )
}

export default Footer