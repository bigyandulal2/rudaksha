"use client";
import SectionInfo from "../SectionInfo";
 import { FaArrowUp } from "react-icons/fa";

const categories = [
  {
    id: 1,
    title: "Rudraksha Collection",
    description: "Authentic Nepal & Java beads for protection, clarity & spiritual growth.",
    image: "/category/category-1.png", // From search: Rudraksha collection
  },
  {
    id: 2,
    title: "Yantra Collection",
    description: "Sacred geometric tools empowered for balance, energy & attract positivity.",
    image: "/category/category-2.png", // Yantra example
   
  },
  {
    id: 3,
    title: "Gemstones",
    description: "Authentic Nepal & Java beads for protection, clarity & spiritual growth.",
    image: "/category/category-3.png", // Gemstones mala
    
  },
  {
    id: 4,
    title: "Spiritual Accessories",
    description: "Authentic Nepal & Java beads for protection, clarity & spiritual growth.",
    image: "/category/category-4.png", // Pendant accessory
   
  }
];

const featuredProducts = [
  {
    id: 1,
    name: "1 mukhi rudraksha locket with silver capping",
    price: "$155.00",
    oldPrice: "$165.00",
    image: "/category/category-1.png"
  },
  {
    id: 2,
    name: "1 mukhi rudraksha locket with silver capping",
    price: "$155.00",
    oldPrice: "$165.00",
    image: "/category/category-2.png"
  },
  {
    id: 3,
    name: "1 mukhi rudraksha locket with silver capping",
    price: "$155.00",
    oldPrice: "$165.00",
    image: "/category/category-3.png"
  },
  {
    id: 4,
    name: "1 mukhi rudraksha locket with silver capping",
    price: "$155.00",
    oldPrice: "$165.00",
    image: "/category/category-4.png"
  }
];

const ShreeYantraShop = () => {
    return (
      <section className="section-container">
        <SectionInfo title="Featured Collections" heading="Shop by Category" className="pt-[100px] pb-[56px]"/>
  
        {/* Categories */}
        <div className="pb-[76px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="bg-white rounded-sm overflow-hidden shadow hover:shadow-lg transition"
              >
                <div className="h-52 overflow-hidden">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
  
                <div className="p-[20px]">
                  <h3 className="font-semibold text-[20px] mb-2">
                    {cat.title}
                  </h3>
                  <p className="text-[14px] text-gray-600">
                    {cat.description}
                  </p>
                  <button className="flex items-center gap-2 text-[14px] py-[12px] font-medium text-background-r">
                <FaArrowUp className="rotate-45 fill-background-r" />
                SHOP RUDRAKSHA
              </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  };
  
  export default ShreeYantraShop;
  