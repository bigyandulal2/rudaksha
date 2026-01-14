import SectionInfo from "../SectionInfo"
import { FaRegHeart } from "react-icons/fa";

const featuredProducts = [
    {
      id: 1,
      title: "1 mukhi rudraksha locket with silver capping",
      brand: "By shree yantra",
      price: 155,
      originalPrice: 155,
      image: "/product/product-rudaksha.png",
    },
    {
      id: 2,
      title: "5 mukhi rudraksha mala for daily meditation",
      brand: "By shree yantra",
      price: 120,
      originalPrice: 145,
      image: "/product/product-rudaksha.png",
    },
    {
      id: 3,
      title: "7 mukhi rudraksha for wealth & prosperity",
      brand: "By shree yantra",
      price: 199,
      originalPrice: 230,
      image: "/product/product-rudaksha.png",
    },
    {
      id: 4,
      title: "Gauri Shankar rudraksha certified Nepal origin",
      brand: "By shree yantra",
      price: 299,
      originalPrice: 350,
      image: "/product/product-rudaksha.png",
    },
  ];
  
  
  export default function FeaturedProducts() {
    return (
      <div className="bg-white pb-[80px]">
        <section className="section-container">
          <SectionInfo
            title="Featured Products"
            heading="Get the best quality Rudraksha"
            className="pb-[52px] pt-[80px]"
          />
  
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="border border-gray-300 bg-white rounded-sm p-[23px] relative"
              >
                {/* image box */}
                <div className="bg-background-lo center-flex relative py-[24px] px-[24px]">
                  <FaRegHeart
                    size={18}
                    className="absolute right-4 top-4 cursor-pointer"
                  />
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-[159px] h-[153px] object-contain shrink-0"
                  />
                </div>
  
                {/* content */}
                <div className="pt-[27px]">
                  <span className="text-black opacity-[54%]">
                    {product.brand}
                  </span>
  
                  <p className="text-[20px] line-clamp-2 font-medium">
                    {product.title}
                  </p>
  
                  <p className="flex gap-2 mt-1">
                    <span className="text-background-r text-[18px] font-medium leading-[22px]">
                      ${product.price}.00
                    </span>
  
                    <del className="text-background-r text-sm font-medium opacity-[78%] self-end">
                      ${product.originalPrice}.00
                    </del>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }
  