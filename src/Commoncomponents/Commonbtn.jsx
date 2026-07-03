import React from 'react'

const Commonbtn = ({ text, color, hovercolor }) => {
  return (
    <div>
        <button className={`px-4 py-2 rounded ${color} ${hovercolor} cursor-pointer`}>{text}</button>
    </div>
  )
}

export default Commonbtn