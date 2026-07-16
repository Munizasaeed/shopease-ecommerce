'use client';
import Image from 'next/image';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import Footer from '../../component/Footer';
// 👇 1. Firebase ke tools import kiye
// Is line ko change karein:
import { db } from '../../../../firebase';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';

export default function HomeProductsList() {
  // 👇 2. Static array ki jagah ab data state mein se aayega
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);


  // 🔌 3. Page load hote hi Firebase se data khinchne wala useEffect
  useEffect(() => {
    const fetchFirebaseProducts = async () => {
      try {
        // Firebase ke 'products' collection se data mangwaya
        const querySnapshot = await getDocs(collection(db, 'products'));
        const liveProducts = querySnapshot.docs.map(doc => ({
          id: doc.id, // Firebase ki auto-generated unique ID
          ...doc.data()
        }));
        
        setProducts(liveProducts);
      } catch (error) {
        console.error("Firebase se data lane mein galti hui:", error);
      } finally {
        setLoading(false); // Loader ko band kiya
      }
    };

    fetchFirebaseProducts();
  }, []);
const handleDelete = async (id) => {
  try {
    // 1. Firebase se delete kiya (await)
    const productRef = doc(db, 'products', id);
    await deleteDoc(productRef);
    
    // 2. 🔥 Bina page load kiye screen se gayab karne ka jadu:
    setProducts((puraneProducts) => puraneProducts.filter(item => item.id !== id));

    alert("Product delete ho gaya! 🧹");
  } catch (error) {
    console.error("Delete karne mein error aaya:", error);
    alert("Oops! Delete nahi ho saka.");
  }
};

  return (
    <>
  
      <div className="pt-10 px-6 min-h-screen bg-[#0e1d41] text-white mt-3">
          <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-5">
        <div>
          <h1 className="text-3xl font-black tracking-wide">✨ Our Shop</h1>
          <p className="text-sm text-gray-400 mt-1">Showing all products live from Firebase</p>
        </div>
        <Link href="/dashboard">
          <button className="bg-white/10 hover:bg-white/20 text-xs sm:text-sm border border-white/10 px-4 py-2.5 rounded-xl transition-all">
            Go to Dashboard 📊
          </button>
        </Link>
      </div>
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
                      <Link href={`/dashboard/showproduct/${item.id}`} className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-xl border border-blue-500/30 font-semibold tracking-wider hover:bg-blue-500 hover:text-white transition-all">
                        Details
                      </Link>
                    </div>

                    {/* Add to Cart Button */}
                   
                  </div>
            <button 
  onClick={() => handleDelete(item.id)}
  className="bg-red-600 hover:bg-red-700 text-white font-bold mt-3 py-2 px-4 rounded-xl transition-all active:scale-95 text-sm"
>
  Delete 🗑️
</button>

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