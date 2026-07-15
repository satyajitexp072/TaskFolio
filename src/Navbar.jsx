import React from 'react'

const Navbar = () => {
  return (
        <nav className='bg-blue-900 text-white flex flex-col md:flex-row justify-center items-center gap-2 md:gap-20 py-4 px-4'>
    <div className='font-bold text-xl md:text-3xl text-center'>
        TaskFolio - Plan Your Day
    </div>

    <div className='font-bold text-lg md:text-3xl text-center'>
        One Task at a Time !
    </div>
</nav>
  )
}

export default Navbar
