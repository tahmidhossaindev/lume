import React from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/Container'

const Error = () => {
  return (
    <section className="bg-[#F4F1EA] py-28">
      <Container>
        <div className="max-w-lg mx-auto text-center">
          <p className="font-lume text-[14px] font-semibold uppercase text-[#6B675F] mb-3">
            404
          </p>
          <h1 className="font-instrument text-[64px] leading-none text-[#111111] mb-4">
            Page not <span className="italic">found</span>
          </h1>
          <p className="font-lume text-[15px] text-[#6B675F] mb-8">
            The page you’re looking for doesn’t exist or may have moved.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#111111] text-white px-7 py-3 font-lume font-medium text-[14px] hover:bg-[#D8F352] hover:text-[#111111] transition-colors duration-300"
          >
            Back to home
          </Link>
        </div>
      </Container>
    </section>
  )
}

export default Error
