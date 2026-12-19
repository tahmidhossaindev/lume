import React from 'react'

// Max-width centered page wrapper with mobile/tablet side padding
const Container = ({ className = '', children }) => {
  return (
    <div className={`max-w-330 mx-auto px-4 sm:px-6 xl:px-0 ${className}`}>
      {children}
    </div>
  )
}

export default Container
