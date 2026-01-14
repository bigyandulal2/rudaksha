import { FaArrowUp } from "react-icons/fa";
import SectionInfo from "../SectionInfo"
export const blogs = [
  {
    id: 1,
    image: "/blog/blog-namaste.png",
    date: "Aug 20, 2025",
    title: "How to identify a genuine rudraksha",
    link: "/blogs/how-to-identify-genuine-rudraksha",
  },
  {
    id: 2,
    image: "/blog/blog-mala.png",
    date: "Aug 20, 2025",
    title: "How to identify a genuine rudraksha",
    link: "/blogs/how-to-identify-genuine-rudraksha",
  },
  {
    id: 3,
    image: "/blog/blog-guru.png",
    date: "Aug 20, 2025",
    title: "How to identify a genuine rudraksha",
    link: "/blogs/how-to-identify-genuine-rudraksha",
  },
];

export default function Blogs() {
  return (
    <section className="section-container">
        {/* section heading */}
        <SectionInfo title="Blogs" heading="Insights & Spiritual guides" className="pb-[52px]"/>
        {/*image content here  */}
        <div className="flex flex-wrap gap-3">
{ blogs.map((blog)=>{
   return (
   <div key={blog.id} className="flex-1 bg-white rounded-lg shadow-sm overflow-hidden group">
      {/* Image */}
      <div className="overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-[366px] object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="py-[27px] px-[24px]">
        <p className="text-xs text-gray-500 uppercase mb-2">
          {blog.date}
        </p>

        <h3 className="text-base font-medium text-black mb-4 leading-snug">
          {blog.title}
        </h3>

        <a
          href={blog.link}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#A33D1F] hover:gap-3 transition-all"
        >
           <FaArrowUp className="rotate-45 text-xs" />  
          READ ALL
         
        </a>
      </div>
    </div>)
})}

      



        </div>
      
    </section>
  )
}
