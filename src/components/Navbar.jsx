import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="w-full flex justify-between items-center px-10 py-4 text-white bg-amber-950">
      <Link to='/' className='text-4xl'>Wellcome</Link>

      <div className="flex gap-5">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/courses">Courses</Link>
      </div>
    </div>
  )
}

export default Navbar
