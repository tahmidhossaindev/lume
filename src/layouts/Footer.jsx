import React from 'react'
import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import { FaInstagram, FaPinterest, FaTiktok, FaYoutube } from 'react-icons/fa'
import Container from '../components/Container'
import Reveal from '../components/common/Reveal'

const Footer = () => {
  return (
    <section className="bg-[#111111] rounded-t-[28px] sm:rounded-t-[40px] overflow-hidden">
      <Container>
        <Reveal>
        {/* newsletter */}
        <div className="first py-12 sm:py-16 lg:py-20 border-b border-[#2E2E2E]">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8">
            <div className="promo">
              <h2 className="font-instrument text-white text-[44px] sm:text-[58px] lg:text-[72px] leading-[1.05] mb-3">
                Join the lumé club,
                <br />
                <span className="italic">get 15% off.</span>
              </h2>
              <p className="font-lume text-[#ACACAC] text-[15px] sm:text-[18px] max-w-lg">
                Early access to drops, members-only sales and styling notes. No
                spam, ever.
              </p>
            </div>

            <div className="subs w-full lg:w-auto lg:min-w-[460px]">
              <div className="email flex items-center justify-between w-full lg:max-w-150 bg-[#242424] border border-[#474747] rounded-full p-1.5 pl-5 sm:pl-7 mb-3 gap-2">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 min-w-0 bg-transparent font-lume text-[14px] sm:text-[16px] text-white placeholder:text-[#9C9C9C] focus:outline-none"
                />
                <button
                  type="submit"
                  className="group flex items-center gap-2 sm:gap-3 bg-[#D8F352] text-[#111111] font-medium text-[14px] sm:text-[15px] rounded-full py-2 pl-4 sm:pl-6 pr-2 cursor-pointer hover:bg-[#111111] hover:text-white transition-colors hover:scale-105 ease-in-out duration-450 shrink-0"
                >
                  <span>Subscribe</span>
                  <span className="flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 bg-[#111111] text-[#D8F352] rounded-full group-hover:bg-[#D8F352] group-hover:text-[#111111] transition-colors ease-in-out duration-450">
                    <FiArrowUpRight size={17} />
                  </span>
                </button>
              </div>
              <p className="text-[#7C7C7C] font-lume text-[13px] sm:text-[14px]">
                By subscribing you agree to our Privacy Policy.
              </p>
            </div>
          </div>
        </div>

        {/* links & socials */}
        <div className="second py-12 lg:py-13.75 border-b border-[#2E2E2E]">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:justify-between items-start gap-8 lg:gap-6">
            {/* brand & socials */}
            <div className="firstcolumn col-span-2 sm:col-span-3 lg:col-span-1">
              <div className="logo">
                <Link to="/">
                  <h3 className="font-instrument text-[40px] text-white">
                    lumé.
                  </h3>
                </Link>
              </div>
              <p className="font-lume text-[15px] sm:text-[16px] text-[#ACACAC] my-4 sm:my-5 max-w-xs">
                Considered essentials for modern living. Designed in Copenhagen,
                made responsibly.
              </p>
              <div className="socials flex gap-x-3">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 p-3.5 sm:p-5 hover:scale-105">
                    <FaInstagram />
                  </div>
                </a>

                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="TikTok"
                >
                  <div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 p-3.5 sm:p-5 hover:scale-105">
                    <FaTiktok />
                  </div>
                </a>

                <a
                  href="https://www.pinterest.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Pinterest"
                >
                  <div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 p-3.5 sm:p-5 hover:scale-105">
                    <FaPinterest />
                  </div>
                </a>

                <a
                  href="https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                >
                  <div className="bg-[#111111] rounded-full border-2 border-[#414141] text-white text-[18px] hover:bg-[#D8F352] hover:text-[#111111] ease-in-out duration-400 p-3.5 sm:p-5 hover:scale-105">
                    <FaYoutube />
                  </div>
                </a>
              </div>
            </div>

            {/* shop links */}
            <div className="secondColumn">
              <h3 className="font-semibold font-lume text-[13px] sm:text-[14px] text-[#888888] uppercase mb-3.5">
                Shop
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop?view=new-in">New arrivals</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop?search=shirt">Apparel</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop?search=watch">Accessories</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop?category=Furniture">Home & Living</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop">Gift cards</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/sale">Sale</Link>
                </li>
              </ul>
            </div>

            {/* help links */}
            <div className="thirdColumn">
              <h3 className="font-semibold font-lume text-[13px] sm:text-[14px] text-[#888888] uppercase mb-3.5">
                Help
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/cart">Order tracking</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/checkout">Shipping & delivery</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/cart">Returns & exchanges</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop">Size guide</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop">FAQ</Link>
                </li>
              </ul>
            </div>

            {/* company links */}
            <div className="fourthColumn">
              <h3 className="font-semibold font-lume text-[13px] sm:text-[14px] text-[#888888] uppercase mb-3.5">
                company
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/">About lumé</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/">Sustainability</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/shop?view=journal">Journal</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <Link to="/">Careers</Link>
                </li>
                <li className="font-lume text-[15px] sm:text-[16px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <a href="mailto:se9k@gmail.com">Contact</a>
                </li>
              </ul>
            </div>

            {/* contact info */}
            <div className="fifthColumn col-span-2 sm:col-span-1">
              <h3 className="font-semibold font-lume text-[13px] sm:text-[14px] text-[#888888] uppercase mb-3.5">
                get in touch
              </h3>
              <ul className="flex flex-col gap-3">
                <li className="font-lume font-semibold text-[16px] sm:text-[18px] text-white hover:text-[#D8F352] ease-in-out duration-450">
                  <a href="mailto:se9k@gmail.com">se9k@gmail.com</a>
                </li>
                <li className="font-lume font-semibold text-[16px] sm:text-[18px] text-[#C3C3C3] hover:text-[#D8F352] ease-in-out duration-450">
                  <a href="tel:+15550142026">+1 (555) 014-2026</a>
                </li>
                <li className="font-lume text-[14px] text-[#888888]">
                  Mon–Sun · 8am–10pm
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* bottom bar */}
        <div className="third py-8 sm:py-12">
          <div className="watermark text-[#949494] font-lume text-[14px] sm:text-[16px]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5">
              <div className="firstrow flex flex-wrap gap-x-2 gap-y-1">
                <p>© 2026 lumé Studio. All rights reserved.</p>
                <div className="links flex gap-x-2">
                  <Link
                    to="/"
                    className="hover:text-[#D8F352] ease-in-out duration-400"
                  >
                    Privacy
                  </Link>
                  <p>·</p>
                  <Link
                    to="/"
                    className="hover:text-[#D8F352] ease-in-out duration-400"
                  >
                    Terms
                  </Link>
                  <p>·</p>
                  <Link
                    to="/"
                    className="hover:text-[#D8F352] ease-in-out duration-400"
                  >
                    Cookies
                  </Link>
                </div>
              </div>

              <div className="paymentMethods flex flex-wrap gap-2">
                {[
                  'VISA',
                  'Mastercard',
                  'Amex',
                  'Apple Pay',
                  'G Pay',
                  'PayPal',
                ].map((method) => (
                  <div
                    key={method}
                    className="slot bg-[#282828] py-2 px-3 rounded-xl text-white text-[13px] sm:text-[14px] font-lume hover:bg-[#111111] ease-in-out duration-450 font-semibold"
                  >
                    <p>{method}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* watermark logo */}
        </Reveal>
        <div className="w-full h-24 sm:h-44 lg:h-75 overflow-hidden flex justify-center">
          <h2 className="text-[#D4F354] text-[120px] sm:text-[220px] lg:text-[360px] leading-none tracking-tight select-none translate-y-2 sm:translate-y-4 font-instrument">
            lumé.
          </h2>
        </div>
      </Container>
    </section>
  )
}

export default Footer
