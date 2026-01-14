

export default function AboutShreeYantra() {
  return (
    <div className="bg-background-w">
        <section className="section-container" >
        <div className="bg-cover overflow-hidden bg-[50%_center] py-[80px] px-[60px] rounded-[5px] relative" style={{backgroundImage:"url('/shreeyantra/shreeyantra-bg.png')"}}>
      
          <img src={"/shreeyantra/shreeyantra-bghand.png"} className="absolute right-0 -bottom-10 object-cover h-0 md:h-[250px] lg:h-[300px] xl:h-[350px]"/>
      
        <div className="max-w-[534px]">
            <button className="bg-background-w p-[13px] text-center rounded-[8px] border border-1 text-background-gr mb-[14px] font-medium"> About ShreeYantra</button>
            <h3 className="font-medium text-[36px] -tracking-[2%] text-background-w mb-[16px]">A Modern Path to Ancient Energy</h3>
            <p className="text-background-w text-[16px] font-[400] opacity-[75%] mb-[19px]">At Shree Yantra International, we honor traditional Vedic wisdom while ensuring modern transparency and authenticity.  Our products are ethically sourced, blessed through ritualistic processes, and verified with trusted certification partners</p>
            <button className="text-background-w py-[15px] px-[20px] rounded-[8px] border border-1 border-white text-white"> Know our story</button>
          </div>
          </div> 
        </section>
    </div>
  )
}
 