'use client';
import { useState, useEffect, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '../../../component/Navbar';
import Footer from '../../../component/Footer';
import { useCart } from "@/context/CartContext";
// 👇 Firebase ke tools single product uthane ke liye
// Is line ko change karein:
import { db } from "../../../../../firebase";
import { doc, getDoc } from 'firebase/firestore';

export default function ProductDetailsPage({ params: paramsPromise }) {
  // Next.js mein params ko unwrap karne ke liye use() hook
  const params = use(paramsPromise);
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        // 🔥 Firebase ko bataya ke 'products' collection mein is specific 'id' wali file dhoondo
        const docRef = doc(db, 'products', id);
//         doc() (Reference Banana): Yeh Firebase ka ek function hai jo rasta (address) tayaar karta hai. Humne isay 3 cheezein batayin:

// db: Hamara database.

// 'products': Collection (folder) ka naam.

// id: Us specific product ka naam/ID jo humein dhoondni hai.

// Simple words mein: "Firebase ke products folder mein se is ID wali file ka address nikal lo."
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No such product found!");
        }
      } catch (error) {
        console.error("Single product lane mein galti hui:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchSingleProduct();
//     Next.js jab pehli dafa render hota hai, toh kabhi-kabhi URL se id dhoondne mein use ek microsecond lagta hai aur shuru mein id undefined (khali) hoti hai.

// Yeh if (id) check karta hai ke: "Bhai, jab tak URL se sach mein product ki id mil na jaye, tab tak Firebase ko request mat bhejna." Is se hamara code fuzool database queries chalane se bach jata hai!
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0e1d41] flex items-center justify-center text-white">
        <p className="text-lg font-semibold tracking-wider animate-pulse">Loading Product Details... ⏳</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0e1d41] flex flex-col items-center justify-center text-white">
        <p className="text-lg text-gray-400">Product not found!</p>
        <Link href="/user/product" className="text-blue-400 mt-4 hover:underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 min-h-screen bg-[#0e1d41] text-white pb-12">
        <div className="max-w-5xl mx-auto">
          
          {/* Back Button */}
          <Link href="/user/product" className="text-sm text-gray-400 hover:text-white transition-all inline-block mb-6">
            ← Back to Shop
          </Link>

          {/* Main layout split into Image and Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl items-start">
            
            {/* Left Side: Product Image */}
            <div className="w-full h-112.5 bg-white/5 rounded-2xl overflow-hidden relative border border-white/10">
           <Image 
    src={product.img} 
    alt={product.title} 
    fill
    unoptimized // 👈 External domains (jaise ImgBB) se error nahi aane dega
    className="object-cover"
    priority
  />
               
            </div>

            {/* Right Side: Comprehensive Details */}
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                  {product.skinType || "All Skin Types"}
                </span>
                <h1 className="text-3xl font-black tracking-wide mt-3 text-white">{product.title}</h1>
                <p className="text-2xl font-extrabold text-blue-400 mt-2">${product.price}</p>
              </div>

              <p className="text-gray-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                {product.description}
              </p>

              {/* 🌟 Benefits List (Agra array ho) */}
              {product.benefits && product.benefits.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Key Benefits</h3>
                  <ul className="list-disc list-inside text-sm text-gray-300 space-y-1 pl-1">
                    {product.benefits.map((benefit, index) => (
                      <li key={index}>{benefit}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 🧴 How To Use Section */}
              {product.howToUse && (
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">How To Use</h3>
                  <p className="text-sm text-gray-300 bg-white/5 p-3.5 rounded-xl border border-white/5 leading-relaxed">
                    {product.howToUse}
                  </p>
                </div>
              )}

              {/* 🔬 Ingredients Section */}
              {product.ingredients && (
                <div className="space-y-1.5">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Ingredients</h3>
                  <p className="text-xs text-gray-400 leading-relaxed italic">
                    {product.ingredients}
                  </p>
                </div>
              )}

              {/* Add to Cart CTA */}
              <button 
                onClick={() => {
                  addToCart(product);
                  alert(`${product.title} cart mein add ho gaya!`);
                }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 text-sm tracking-wider mt-4"
              >
                Add to Cart 🛒
              </button>

            </div>

          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}