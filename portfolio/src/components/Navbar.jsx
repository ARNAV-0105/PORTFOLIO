import React from 'react'

const Navbar = () => {
  return (
    <div className='bg-[#080708] w-full h-20 flex justify-center items-center'>
        <div className='w-3/4 h-15 px-10 py-5 flex fixed top-0 items-center justify-center gap-20 rounded-full bg-linear-to-b from-[#262024] to-transparent z-30'>
            <a className='text-[#F2EFEF] text-xl font-semibold ' href="#home">Home</a>
            <a className='text-[#F2EFEF] text-xl font-semibold ' href="#about">About</a>
            <a className='text-[#F2EFEF] text-xl font-semibold ' href="#work">Work</a>
            <a className='text-[#F2EFEF] text-xl font-semibold ' href="#contact">Contact</a>
        </div>
    </div>
  )
}

export default Navbar