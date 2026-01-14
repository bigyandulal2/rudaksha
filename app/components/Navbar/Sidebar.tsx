"use client";
import { GoSidebarExpand } from "react-icons/go";
import { LuHouse } from "react-icons/lu";
import { FiPlusCircle } from "react-icons/fi";
import { AiOutlineMessage } from "react-icons/ai";
const size=24;
export default function Sidebar() {
  return (
        <aside className="
      fixed top-0 left-0 
      h-auto w-[72px]
      flex flex-col items-center
      py-6 gap-6
      z-50
    ">
        <ul className="flex flex-col center-flex gap-3 text-[#4D4D4D]">
            <li><GoSidebarExpand size={size}/></li>
            <li><LuHouse size={size}/></li>
            <li><FiPlusCircle size={size}/></li>
            <li><AiOutlineMessage size={size}/></li>
        </ul>
 
    </aside>
   
  )
}
