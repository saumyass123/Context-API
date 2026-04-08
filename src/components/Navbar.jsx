import React, { useState, useContext } from 'react'
import { FaCar } from 'react-icons/fa'
import { FiShoppingCart, FiUser } from 'react-icons/fi'
import { IoMdClose, IoMdMenu } from 'react-icons/io'
import { NavLink } from 'react-router-dom'
import { CartContext } from '../context/CartContext'

function Navbar() {

  const [open, setOpen] = useState(false)

  // ✅ Correct way
  const { cart } = useContext(CartContext);

  const List = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "TodoList", path: "/todoList" },
    { name: "Contact", path: "/contact" }
  ]

  return (
    <div className='fixed w-full top-0 h-16 z-50 bg-black'>
      <div className='p-4 text-white flex justify-between max-w-7xl mx-auto items-center'>

        {/* Logo */}
        <FaCar className='text-3xl'/>

        {/* Desktop Menu */}
        <div className='hidden md:flex'>
          <ul className='flex gap-10'>
            {List.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive ? "text-white" : "hover:text-yellow-300"
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Icons */}
        <div className='flex items-center gap-5'>

          <NavLink to="/profile">
            <FiUser className="text-xl cursor-pointer" />
          </NavLink>

          <NavLink to="/cart" className="relative">
            <FiShoppingCart className="text-xl cursor-pointer" />

            {/* Cart Count */}
            {cart && cart.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 rounded-full">
                {cart.length}
              </span>
            )}
          </NavLink>

          {/* Mobile Button */}
          <button
            className='text-2xl md:hidden'
            onClick={() => setOpen(!open)}
          >
            {open ? <IoMdClose /> : <IoMdMenu />}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className='md:hidden bg-black text-white'>
          <ul className='flex flex-col gap-3 text-center p-4'>
            {List.map((item, index) => (
              <li key={index} onClick={() => setOpen(false)}>
                <NavLink to={item.path}>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default Navbar