import Image from "next/image";
import skincare1Img from "../../images/skincare1.jpg";
import skincare2Img from "../../images/skincare2.jpg";
import skincare3Img from "../../images/skincare3.jpg";
import Link from "next/link";
import { FaArrowRight, FaStar } from "react-icons/fa";

const cards = [
  { title: "Face Serum", desc: "Hydrates & brightens skin naturally.", price: "Rs. 1200", img: skincare1Img, rating: 4.8 },
  { title: "Moisturizer", desc: "24hr deep hydration for all skin types.", price: "Rs. 900", img: skincare2Img, rating: 4.6 },
  { title: "Sunscreen SPF 50", desc: "Protects skin from harmful UV rays.", price: "Rs. 700", img: skincare3Img, rating: 4.9 },
];

export default function Cards() {
  return (
    <div className="bg-[#0d2a4a] py-16 mt-3">
      <div className="max-w-350 mx-auto px-4 sm:px-8">

        {/* Section Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-blue-400 text-sm font-semibold tracking-wide uppercase mb-1">Our Collection</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Bestselling Products</h2>
          </div>

          <Link
            href="/user/product"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-white border border-white/30 px-5 py-2.5 rounded-full hover:bg-white hover:text-[#0d2a4a] transition-all duration-300"
          >
            View All <FaArrowRight className="text-xs" />
          </Link>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((item, i) => (
            <Link
              href="/user/product"
              key={i}
              className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-48 overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 text-[#0d2a4a] text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                  <FaStar className="text-amber-500 text-[10px]" /> {item.rating}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-400 mt-1.5 leading-relaxed">
                  {item.desc}
                </p>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                  <p className="text-xl font-extrabold text-white">{item.price}</p>
                  <span className="text-xs font-semibold text-blue-300 bg-blue-500/10 px-3 py-1.5 rounded-full group-hover:bg-blue-500 group-hover:text-white transition-all">
                    Shop Now
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile View All */}
        <Link
          href="/user/product"
          className="sm:hidden flex items-center justify-center gap-2 text-sm font-semibold text-white border border-white/30 px-5 py-3 rounded-full hover:bg-white hover:text-[#0d2a4a] transition-all duration-300 mt-8"
        >
          View All <FaArrowRight className="text-xs" />
        </Link>

      </div>
    </div>
  );
}