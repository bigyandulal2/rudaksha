"use client";
import { IoMdSearch } from "react-icons/io";
import { BsBag } from "react-icons/bs";
import { FiUser } from "react-icons/fi";
import { FaRegHeart } from "react-icons/fa";
const items = ["Rudraksha", "Siddha Mala", "About us", "Blog"];

export default function DesktopNav() {
  return (
    <div className="hidden md:flex items-center justify-between">
      {/* Logo */}
      <div className="w-[143px]">
        <img src="/logo.png" className="w-full"  alt="Logo" />
      </div>

      {/* Navigation Links */}
      <ul className="flex space-x-8">
        {items.map((item, index) => (
          <li
            key={index}
            className="text-gray-800 hover:text-blue-600 cursor-pointer text-background-b font-semibold"
          >
            {item}
          </li>
        ))}
      </ul>
      {/* search bar here */}
      <form className="relative bg-background-w rounded-[1000px] w-[400px]  overflow-hidden flex items-center">
      <input
        type="text"
        placeholder="Search Rudraksha"
        className="w-full px-4  border-none outline-none focus:outline-none focus:ring-0  text-[#000000]"
      />
      <button type="submit" className="p-2 bg-background-o rounded-[1000px] text-center mr-2 ">
        <IoMdSearch size={30} className="" />
      </button>
    </form>
    {/* icons */}
  <div className="bg-white py-1  px-3 center-flex gap-3 rounded-[1000px]">
    <FaRegHeart/>
    <BsBag/>
    <div className="p-3 bg-background-o rounded-[1000px]">   <FiUser/>      </div>
    </div>
    </div>
  );
}
