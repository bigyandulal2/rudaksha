"use client";
import { FaArrowUp } from "react-icons/fa";
import SectionInfo from "../SectionInfo";

export default function BestSellers() {
  return (
    <section className="section-container">
      {/* Heading */}
      <SectionInfo title={"Bestsellers"} heading={"Our most loved products"} className={"pt-[63px] pb-[56px]"}/>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8  items-stretch">

        {/* LEFT BIG CARD */}
        <div className="relative rounded-sm overflow-hidden h-full">
  <img
    src="/bestseller/bestseller-left.png"
    alt="Sacred Power Beads"
    className="w-full h-full object-cover"
  />
</div>


        {/* RIGHT STACK */}
        <div className="flex flex-col gap-8 h-full">

          {/* TOP CARD (BEIGE) */}
          <div className="relative bg-[#efe3d6] rounded-sm p-8 flex items-center overflow-hidden flex-1">
            
            {/* Text */}
            <div className="max-w-[55%] z-10">
              <h3 className="text-xl font-medium mb-2 leading-snug text-[32px]">
                10 mukhi rudraksha <br /> (nepali) - collector
              </h3>
              <p className="text-sm mb-4 text-gray-700">
                Authentic nepal & java beads for protection,
                clarity & spiritual growth.
              </p>

              <button className="flex items-center gap-2 text-sm font-medium text-background-r">
                <FaArrowUp className="rotate-45 fill-background-r" />
                SHOP RUDRAKSHA
              </button>
            </div>

            {/* Image Stack */}
            <div className="w-[300px]  absolute right-10 bottom-1 ">
              <img
                src="/bestseller/bestseller-rud.png"
                alt="holder"
                className="w-full"
              />
          
            </div>
          </div>

          {/* BOTTOM CARD (RED) */}
          <div className="relative bg-background-r rounded-sm p-8 flex items-center  text-background-w flex-1">
            
            {/* Text */}
            <div className="max-w-[55%] z-10 ">
              <h3 className="text-xl font-medium mb-2 leading-snug text-background-w opacity-90 text-[32px]">
                10 mukhi rudraksha <br /> (nepali) - collector
              </h3>
              <p className="text-sm mb-4  text-background-w opacity-40">
                Authentic nepal & java beads for protection,
                clarity & spiritual growth.
              </p>

              <button className="flex items-center gap-2 text-sm font-medium text-white">
                <FaArrowUp className="rotate-45 fill-white"  />
                SHOP RUDRAKSHA
              </button>
            </div>

            {/* Necklace */}
            <img
              src="/bestseller/bestseller-necklace.png"
              alt="rudraksha necklace"
              className="w-[200px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
