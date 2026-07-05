import Image from "next/image";
import skincareImg from "../../images/skincare.webp";

export default function Hero() {
  return (
    <div className="relative w-full h-75 sm:h-100 lg:h-125 mt-4">
      
      {/* Background Image */}
      <Image
        src={skincareImg}
        alt="Skincare Banner"
        fill
        className="object-cover"
        priority
      />

      {/* Text Overlay - Left Side */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-md px-6 sm:px-12 lg:px-20">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight drop-shadow-lg">
            Glow Naturally, <br /> Every Single Day
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-white/90 drop-shadow-md">
            Discover skincare made with love — gentle, effective, and made for you.
          </p>
          <button className="mt-6 bg-white text-[#0e1d41] font-semibold px-6 py-2 sm:py-3 rounded-full hover:bg-gray-100 transition shadow-md">
            Shop Now
          </button>
        </div>
      </div>
    </div>
   
  );
}