const cards = [
  {
    id: 1,
    title: "For protection",
    description:
      "Used to ward off negative energies and create a shield of spiritual safety.",
    icon: "/discovery/shield.png",
  },
  {
    id: 2,
    title: "For health & healing",
    description:
      "Supports physical and emotional well-being by promoting balance and positive energy.",
    icon: "/discovery/heart.png",
  },
  {
    id: 3,
    title: "For wealth",
    description:
      "Helps attract prosperity, financial growth, and abundant opportunities.",
    icon: "/discovery/money.png",
  },
  {
    id: 4,
    title: "For meditation & focus",
    description:
      "Enhances concentration, mindfulness, and deeper spiritual practice.",
    icon: "/discovery/baba.png",
  },
];

export default function ProductGroup() {
  return (
    <div
      className="w-full py-[76px] bg-cover bg-[70%_bottom] relative"
      style={{ backgroundImage: "url('/product/product-bg.png')" }}
    >
      <section className="section-container">
        {/* Heading */}
        <div>

        <div className="mb-12">
          <button className= "btn bg-background-w font-medium mb-[20px]">
            Product Discovery
          </button>
          <h3 className="text-4xl font-semibold text-background-w mb-[52px]">Find what you need</h3>
        </div>

        {/* Cards */}
        <div className="max-w-[800px] grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <div
              key={card.id}
              className=" bg-white rounded-[8px] py-[32px] px-[24px] flex gap-4 items-start shadow-sm"
            > 
              <img
                src={card.icon}
                alt={card.title}
                className="w-10 h-10 mt-2"
              />

              <div>
                <h4 className="text-lg font-semibold mb-1">
                  {card.title}
                </h4>
                <p className="text-sm text-gray-600">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        </div>
   
       {/* image details here  */}
          <img src="/discovery/dhyaan.png" className="absolute right-0 bottom-0 h-[200px] bg-contain" alt="dhyaana" />
       
      </section>
    </div>
  );
}
