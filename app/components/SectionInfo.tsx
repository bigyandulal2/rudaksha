interface Props{
     title:string,
     heading:string,
     className:string
}

export default function SectionInfo({title,heading,className}:Props) {
  return (
    <div className={`flex flex-col  items-center  text-center ${className}`}>
    <button className="py-[13px] px-[14px] rounded-[8px] bg-black text-white text-sm mb-4">
      {title}
    </button>
    <h2 className="font-medium text-black text-[36px] leading-[45px]">
     {heading}
    </h2>
  </div>

  )
}
// Top
// 13px

// Right
// 14px

// Bottom
// 13px

// Left
// 14px
