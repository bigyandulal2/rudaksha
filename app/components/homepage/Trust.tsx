export const trustFeatures = [
  {
    id: 1,
    title: "Certified Products",
    description:
      "All Rudraksha, Yantras, and gemstones are lab-tested and verified for authenticity.",
    icon: "/trust/tickmark.png",
  },
  {
    id: 2,
    title: "Direct Sourcing",
    description:
      "We source directly from Nepal & Indonesia to ensure purity and true origin.",
    icon: "/trust/earth.png", 
  },
  {
    id: 3,
    title: "Premium Quality",
    description:
      "Hand-selected products with superior finish and natural spiritual power.",
    icon: "/trust/diamond.png",
  },
  {
    id: 4,
    title: "Secure Global Shipping",
    description:
      "Safe, fast, and trackable worldwide delivery with premium protective packaging.",
    icon: "/trust/cube.png",
  },
];


export default function Trust() {
  return (
    <section className="section-container  py-20">
      <div className="flex gap-16  flex-wrap justify-between items-center ">
        
        {/* LEFT IMAGE SECTION */}
        <div className="relative pr-[40px]">
          <div
            className="rounded-3xl"
          />
          <img src={"/trust/trust-bg.png"} className="max-w-[678px] w-full  object-contain"/>

          {/* Heading */}
          <h2 className="
            mt-6 lg:mt-0
            lg:absolute lg:top-0 lg:-right-[40px]
            max-w-[400px]
            text-[32px]
            font-medium leading-tight
          ">
            What makes us trusted by thousands
          </h2>
        </div>

        {/* RIGHT CONTENT */}
        <div className="flex flex-col gap-6 relative max-w-[400px] ">
          {trustFeatures.map((item) => (
            <div
              key={item.id}
              className="flex items-start gap-4 rounded-2xl bg-background-dlo p-6 relative"
            >
              {/* Icon */}
              <div className="absolute -left-5 top-0 h-full flex items-center">

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background-lo shrink-0 ">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="h-6 w-6 object-contain"
                />
              </div>

                </div>
            

              {/* Content */}
              <div className="ml-[20px]">
                <h3 className="text-lg font-semibold text-[#1E1E1E]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#6B6B6B]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
