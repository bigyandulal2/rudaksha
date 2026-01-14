
import HeroContent from "./HeroContent";


export default function HeroSection() {
  return (
    <section className="container-padding">
  <div 
    style={{backgroundImage:"url('/hero/mahadev.png')"}}
    className="relative max-h-[830px] h-[80vh] w-full bg-cover rounded-sm">
      <HeroContent />
     
    </div>


    </section>
  
  );
}
