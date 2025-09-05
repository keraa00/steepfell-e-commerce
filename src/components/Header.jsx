import { FaCartPlus, FaSearch, FaUser } from "react-icons/fa";
import logo from "../assets/espro-logo.svg";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="py-1 px-2 bg-[#8DB9CA]">
        <div className="container mx-auto flex justify-center items-center flex-wrap ">
          <span className="text-md font-medium text-white p-2 tracking-widest 2xl:text-4xl">
            FREE SHIPPING ON ALL U.S. ORDERS $49+
          </span>
        </div>
      </div>

      {/* Navbar */}
      <div className="text-black py-3 px-4 bg-white shadow-sm font-[Josefin-Sans] 2xl:text-4xl font-thin font-semibold sticky top-0 z-50 bg-white shadow-md opacity-95">
        <div className="container mx-auto relative flex items-center justify-between p-4">
          {/* Left */}
          {/* Hamburger: Mobile only */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-2xl focus:outline-none"
            >
              ☰
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-6 z-10">
            <p className="cursor-pointer hover:underline">SHOP</p>
            <p className="cursor-pointer hover:underline">OUR STORY</p>
          </div>

          {/* Center Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2 z-0">
            <img src={logo} alt="espro logo" className="h-8 cursor-alias" />
          </div>

          {/* Right */}
          <div className="hidden md:flex items-center space-x-6 md:space-x-2 lg:space-x-6 z-10">
            <p className="cursor-pointer hover:underline">BREW GUIDES |</p>
            <p className="cursor-pointer hover:underline">BLOG |</p>
            {/* Search */}
            <div>
              <FaSearch className="cursor-pointer" />
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="#000000"
                viewBox="0 0 256 256"
                className="cursor-pointer"
              >
                <path d="M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"></path>
              </svg> */}
            </div>
            {/* User */}
            <div>
              <FaUser className="cursor-pointer" />
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="#000000"
                viewBox="0 0 256 256"
                className="cursor-pointer"
              >
                <path d="M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z"></path>
              </svg> */}
            </div>
            {/* Cart */}
            <div className="relative">
              <FaCartPlus className="cursor-pointer" />
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="#000000"
                viewBox="0 0 256 256"
                className="cursor-pointer"
              >
                <path d="M104,216a16,16,0,1,1-16-16A16,16,0,0,1,104,216Zm88-16a16,16,0,1,0,16,16A16,16,0,0,0,192,200ZM239.71,74.14l-25.64,92.28A24.06,24.06,0,0,1,191,184H92.16A24.06,24.06,0,0,1,69,166.42L33.92,40H16a8,8,0,0,1,0-16H40a8,8,0,0,1,7.71,5.86L57.19,64H232a8,8,0,0,1,7.71,10.14ZM221.47,80H61.64l22.81,82.14A8,8,0,0,0,92.16,168H191a8,8,0,0,0,7.71-5.86Z"></path>
              </svg>
              <span className="absolute -top-2 -right-2 bg-[#659AB1] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                0
              </span> */}
            </div>
          </div>
        </div>
        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 px-4 space-y-2 flex flex-col justify-center font-[monospace]">
            <button className="block text-lg font-medium hover:underline">
              SHOP
            </button>
            <button className="block text-lg font-medium hover:underline">
              OUR STORY
            </button>
            <button className="block text-lg font-medium hover:underline">
              BREW GUIDES
            </button>
            <button className="block text-lg font-medium hover:underline">
              BLOG
            </button>
          </div>
        )}
      </div>
    </>
  );
}
