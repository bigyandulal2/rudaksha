
import BestSellers from "./components/homepage/BestSellers";
import Home from "./components/homepage/Home";
import FeaturedCollections from "./components/homepage/FeaturedCollections";
import ProductGroup from "./components/homepage/ProductGroup";
import ProductSlider from "./components/homepage/ProductSlider";
import FeaturedProducts from "./components/homepage/FeaturedProducts";
import AboutShreeYantra from "./components/homepage/AboutShreeYantra";
import Reviews from "./components/homepage/Reviews";
import Trust from "./components/homepage/Trust";
import Blogs from "./components/homepage/Blogs";
import FAQ from "./components/homepage/FAQ";
export default function page() {
  return (
    <div className='bg-background-o'>
      <Home/>
      <BestSellers/>
      <FeaturedCollections/>
      <FeaturedProducts/>   
      <AboutShreeYantra/>
      <ProductSlider/>
       <ProductGroup/>
       <Reviews/>
       <Trust/>
      <Blogs/>
      <FAQ/>
     
      </div>
  )
}
