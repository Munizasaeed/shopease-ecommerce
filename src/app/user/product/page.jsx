// 'use client';
// import { useState, useEffect } from 'react';
// import Link from 'next/link';
// import Image from 'next/image';
// export default function Home(){
//     const [products,setProducts]=useState([]);
//     const[loading,setLoading]=useState(true);
//     const[error,setError]=useState(null);
//     useEffect(() => {
//   fetch('https://dummyjson.com/products/category/skin-care')
//     .then((res) => {
//       if (!res.ok) {
//         throw new Error('Something went wrong while fetching products!');
//       }
//       return res.json();
//     })
//     .then((data) => {
//       setProducts(data.products);
//       setLoading(false);
//     })
//     .catch((error) => {
//       // ➡️ Yahan error state set ho rahi hai
//       setError(error.message); 
//       setLoading(false);
//     });
// }, []);
//     return(
        
//         <div className="pt-24 px-6 min-h-screen bg-[#0e1d41] text-white">
// {error &&  <div className='text-red-500 text-2xl text-center'>{error}</div> }
// {/* for loading */}
// {loading && (
//       <div className="flex flex-col items-center justify-center py-20">
//         {/* Tailwind's built-in animate-spin */}
//         <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
//         <p className="mt-4 text-gray-400 font-medium tracking-wide">Loading Skincare Products...</p>
//       </div>
//     )}
// {!loading &&!error &&(
//     <div className='grid grid-cols-1 sm:grid-cols-2  md:grid-cols-3 gap-4'>
//       {products.map((item) => (
//         <Link href={`/user/product/${item.id}`} key={item.id} className="bg-white/20 backdrop-blur-md border border-white/20 rounded-xl shadow-lg p-5 hover:bg-white/30 transition">
//           <div className="relative w-full h-40 rounded-lg overflow-hidden">
//             <Image src={item.thumbnail} alt={item.title} fill className="object-cover" />
//           </div>
//           <h3 className="text-lg font-semibold text-white mt-3">{item.title}</h3>
//           <p className="text-sm text-gray-300 mt-2 italic">{item.description}</p>
//           <p className="text-2xl font-extrabold text-white mt-4">${item.price}</p>
//         </Link>
//       ))}

//     </div>
// )}
//         </div>
       

        
//     )
// }
'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../component/Navbar';
import Footer from '../../component/Footer';
import { useCart } from "@/context/CartContext";
import skincare4Img from "../../../images/skincare4.webp";
import skincare5Img from "../../../images/skincare5.jpg";
import skincare6Img from "../../../images/skincare6.jpg";
import skincare7Img from "../../../images/skincare7.jpg";
import skincare8Img from "../../../images/skincare8.jpg";
import skincare9Img from "../../../images/skincare9.jpg";
import skincare10Img from "../../../images/skincare10.webp";
import skincare11Img from "../../../images/skincare11.jpg";

// 🧴 8 Premium Skincare Fake Products Array
const SKINCARE_PRODUCTS = [
  { id: 1, title: "Hydrating Hyaluronic Serum", price: 25, description: "Deeply hydrates the skin, locking in moisture for a plump and dewy glow.", img: skincare4Img },
  { id: 2, title: "Vitamin C Glow Cream", price: 32, description: "Brightens dark spots and boosts radiance for an even-toned skin look.", img: skincare5Img },
  { id: 3, title: "Gentle Tea Tree Cleanser", price: 18, description: "Removes excess oil and dirt while soothing acne-prone skin types.", img: skincare6Img },
  { id: 4, title: "Retinol Anti-Aging Night Serum", price: 45, description: "Reduces fine lines and speeds up skin cell renewal overnight.", img: skincare7Img },
  { id: 5, title: "Niacinamide Pore Tightener", price: 22, description: "Minimizes the appearance of large pores and balances sebum production.", img: skincare8Img },
  { id: 6, title: "Soothing Aloe Vera Gel", price: 15, description: "Calms irritated or sunburned skin with its lightweight cooling formula.", img: skincare9Img },
  { id: 7, title: "Ceramide Barrier Repair Fluid", price: 38, description: "Strengthens and repairs the skin's damaged moisture barrier.", img: skincare10Img },
  { id: 8, title: "Exfoliating AHA/BHA Toner", price: 28, description: "Gently sweeps away dead skin cells to reveal smoother skin texture.", img: skincare11Img },
];

export default function HomeProductsList() {
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
 

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200); // 1.2 seconds smooth loader

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Navbar />
      <div className="pt-24 px-6 min-h-screen bg-[#0e1d41] text-white mt-3">
        
        {/* ⏳ Smooth Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-400 font-medium tracking-wide">Loading Skincare Products...</p>
          </div>
        )}

        {/* 🛍️ Rendered Skincare Products Grid */}
        {!loading && (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto pb-12'>
            {SKINCARE_PRODUCTS.map((item) => (
              // Main Wrapper Div (Link se baahar nikal diya)
              <div 
                key={item.id} 
                className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-4 hover:bg-white/20 hover:border-white/30 hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between"
              >
                {/* 1. Yeh Link sirf Image aur Description par kaam karega */}
                <Link href={`/user/product/${item.id}`} className="cursor-pointer flex-1">
                  <div className="relative w-full h-72 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
                    <Image 
                      src={item.img} 
                      alt={item.title} 
                      fill 
                      className="object-cover" 
                      priority
                    />
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mt-4 tracking-wide line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-300 italic mt-2 line-clamp-2 tracking-wide leading-relaxed">
                    {item.description}
                  </p>
                </Link>
                
                {/* 2. Price and Action Buttons (Link se BAAHAR hain) */}
                <div className="mt-5 pt-3 border-t border-white/5 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-extrabold text-blue-400">${item.price}</span>
                    <Link href={`/user/product/${item.id}`} className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-xl border border-blue-500/30 font-semibold tracking-wider hover:bg-blue-500 hover:text-white transition-all">
                      Details
                    </Link>
                  </div>

                  {/* Add to Cart Button (Ab item.id aur correct product name supply hoga) */}
                  <button 
  onClick={() => {
    addToCart(item);
    alert(`${item.title} cart mein add ho gaya!`);
    
  }}
  className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition"
>
  Add to Cart 🛒
</button>
                </div>
               
              </div>
            ))}
          </div>
        )}
      
      </div>
      <div className='mt-0.5'>
        <Footer />
      </div>
    </>
  );
}