'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../../component/Navbar';
import Footer from '../../component/Footer';
import { useCart } from "@/context/CartContext";
import Image from 'next/image';
// 👇 1. Firebase ke tools import kiye
// Is line ko change karein:
import { db } from '../../../../firebase';
import { collection, getDocs, or } from 'firebase/firestore';

export default function HomeProductsList() {
  // 👇 2. Static array ki jagah ab data state mein se aayega
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // 🔌 3. Page load hote hi Firebase se data khinchne wala useEffect
useEffect(() => {
    const fetchFirebaseProducts = async () => {
      try {
        // Step A: Firebase ko bataya ke 'products' naam ke collection (table/folder) se data chahiye
        const querySnapshot = await getDocs(collection(db, 'products'));
        
        // Step B: querySnapshot raw (kacha) data hota hai. Isko normal JavaScript array mein convert kiya:
        const liveProducts = querySnapshot.docs.map(doc => ({
          id: doc.id, // Har doc ki unique Firebase ID uthayein
          ...doc.data() // Baki saara data (title, price, description, etc.) copy kar liya
        }));
        
        // Step C: State ko update kar diya
        setProducts(liveProducts);
      } catch (error) {
        console.error("There is error fetching data from firebase:", error);
      } finally {
        setLoading(false); // Data milne ke baad ya error aane ke baad loader band kar diya
      }
    };

    fetchFirebaseProducts(); // Function ko execute kiya
  }, []); // [] khali brackets ka matlab hai yeh page load par sirf EK dafa chalega

  return (
    <>
      <Navbar />
      <div className="pt-24 px-6 min-h-screen bg-[#0e1d41] text-white mt-3">
        
        {/* ⏳ Smooth Loading Spinner (Bilkul Same) */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-400 font-medium tracking-wide">Loading Skincare Products...</p>
          </div>
        )}

        {/* 🛍️ Rendered Skincare Products Grid */}
        {!loading && (
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto pb-12'>
            
            {/* 🎯 4. Agar Firebase khali ho toh msg dikhayein */}
            {products.length === 0 ? (
              <div className="col-span-full text-center py-20 text-gray-400">
                <p className="text-lg">No products found in Firebase. Please add some from Dashboard!</p>
              </div>
            ) : (
              // 🎯 5. Loop ab live 'products' par chalega
              products.map((item) => (
                <div 
                  key={item.id} 
                  className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl shadow-xl p-4 hover:bg-white/20 hover:border-white/30 hover:scale-[1.03] transition-all duration-300 flex flex-col justify-between"
                >
                  {/* 1. Link sirf Image aur Description par kaam karega */}
                  <Link href={`/user/product/${item.id}`} className="cursor-pointer flex-1">
                    <div className="relative w-full h-72 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
                      {/* 🔥 Online Image ke liye standard img tag lagaya taake Next.js image domain error na de */}
                      <div className="relative w-full h-72 rounded-xl overflow-hidden bg-white/5 flex items-center justify-center">
  {/* 🔥 Next.js ka official Image component with unoptimized hook */}
  <Image 
    src={item.img} 
    alt={item.title} 
    fill
    unoptimized // 👈 Yeh Next.js ko external domains check karne se rokega aur error khatam kar dega
    className="object-cover"
    priority
  />
</div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-white mt-4 tracking-wide line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-300 italic mt-2 line-clamp-2 tracking-wide leading-relaxed">
                      {item.description}
                    </p>
                  </Link>
                  
                  {/* 2. Price and Action Buttons */}
                  <div className="mt-5 pt-3 border-t border-white/5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xl font-extrabold text-blue-400">${item.price}</span>
                      <Link href={`/user/product/${item.id}`} className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-xl border border-blue-500/30 font-semibold tracking-wider hover:bg-blue-500 hover:text-white transition-all">
                        Details
                      </Link>
                    </div>

                    {/* Add to Cart Button */}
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
              ))
            )}
          </div>
        )}
      
      </div>
      <div className='mt-0.5'>
        <Footer />
      </div>
    </>
  );
}


