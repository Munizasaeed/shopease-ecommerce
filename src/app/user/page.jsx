import Navbar from "../component/Navbar"
import Hero from "../component/Hero";
import Card from "../component/Card";
import Footer from "../component/Footer";

export default function Home() {
  return (
 <div className="max-w-350 mx-auto">
      <Navbar />
      <div className=" sm:pt-18 px-3.5 2xl:px-0 "> {/* 👈 yahan padding lagayein */}
        <Hero />
        <Card />
        <Footer/>
      </div>
    </div>  )
}