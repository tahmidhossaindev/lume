import React from 'react'

// Flex row helper with vertical centering
const Flex = ({ className = '', children }) => {
  return <div className={`flex items-center ${className}`}>{children}</div>
}

export default Flex
