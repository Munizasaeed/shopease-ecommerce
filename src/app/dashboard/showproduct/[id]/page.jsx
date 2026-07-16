'use client';
import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '../../../component/Navbar';
import Footer from '../../../component/Footer';
import { useCart } from "@/context/CartContext";

// 👇 Firebase connection aur tools
import { db } from "../../../../../firebase";
import { doc, getDoc, updateDoc } from 'firebase/firestore';

export default function ProductDetailsPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  // 📝 Edit mode state
  const [isEditing, setIsEditing] = useState(false);

  // 🔥 SARI FIELDS KO EDIT FORM MEIN SHAMIL KIYA
  const [editForm, setEditForm] = useState({ 
    title: '', 
    price: '', 
    description: '',
    skinType: '',
    benefits: '', // Hum isay textarea mein comma-separated (abc, xyz) rakh kar edit karenge
    howToUse: '',
    ingredients: ''
  });

  useEffect(() => {
    const fetchSingleProduct = async () => {
      try {
        const docRef = doc(db, 'products', id);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          setProduct({ id: docSnap.id, ...data });
          
          // Form mein saara data fill kar diya
          setEditForm({ 
            title: data.title || '', 
            price: data.price || '', 
            description: data.description || '',
            skinType: data.skinType || '',
            // Agar benefits array hai toh use string bana diya (comma lagakar) taake input box mein edit ho sake
            benefits: Array.isArray(data.benefits) ? data.benefits.join(', ') : (data.benefits || ''),
            howToUse: data.howToUse || '',
            ingredients: data.ingredients || ''
          });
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
  }, [id]);

  // 💾 SARI FIELDS KO SAVE KARNE KA FUNCTION
  const handleSaveEdit = async () => {
    try {
      const productRef = doc(db, 'products', id);
      
      // Benefits string ko wapas array mein badal rahe hain (comma se split karke extra space khatam kar rahe hain)
      const benefitsArray = editForm.benefits
        ? editForm.benefits.split(',').map(item => item.trim()).filter(item => item !== '')
        : [];

      const updatedFields = {
        title: editForm.title,
        price: Number(editForm.price),
        description: editForm.description,
        skinType: editForm.skinType,
        benefits: benefitsArray,
        howToUse: editForm.howToUse,
        ingredients: editForm.ingredients
      };

      // 1. Firebase Firestore mein update kiya
      await updateDoc(productRef, updatedFields);

      // 2. Local state ko instantly update kiya bina page load kiye
      setProduct((prev) => ({
        ...prev,
        ...updatedFields
      }));

      setIsEditing(false); // Edit mode band
      alert("congratulation your product are saved 🎉");
    } catch (error) {
      console.error("Error updating product:", error);
      alert("it does not update check your connection");
    }
  };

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
        <Link href="/dashboard/showproduct" className="text-blue-400 mt-4 hover:underline">
          ← Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <div className="pt-28 px-6 min-h-screen bg-[#0e1d41] text-white pb-12">
        <div className="max-w-5xl mx-auto">
          
          {/* Back Button */}
          <Link href="/dashboard/showproduct" className="text-sm text-gray-400 hover:text-white transition-all inline-block mb-6">
            ← Back to Shop
          </Link>

          {/* Main layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/5 backdrop-blur-md border border-white/10 p-6 sm:p-8 rounded-3xl shadow-2xl items-start">
            
            {/* Left Side: Product Image */}
            <div className="w-full h-120 bg-white/5 rounded-2xl overflow-hidden relative border border-white/10">
              <Image 
                src={product.img} 
                alt={product.title} 
                fill
                unoptimized
                className="object-cover"
                priority
              />
            </div>

            {/* Right Side: Details or Comprehensive Edit Form */}
            <div className="space-y-6">
              
              {isEditing ? (
                /* 📝 AGAR EDIT MODE ON HAI: SARI FIELDS DIKHAO */
                <div className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/10 max-h-[75vh] overflow-y-auto custom-scrollbar">
                  <h2 className="text-xl font-bold text-yellow-400">Edit Product Full Info ✏️</h2>
                  
                  {/* Title */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Product Title</label>
                    <input 
                      type="text" 
                      value={editForm.title} 
                      onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none"
                    />
                  </div>

                  {/* Price */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Price ($)</label>
                    <input 
                      type="number" 
                      value={editForm.price} 
                      onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none"
                    />
                  </div>

                  {/* Skin Type */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Skin Type</label>
                    <input 
                      type="text" 
                      value={editForm.skinType} 
                      onChange={(e) => setEditForm({ ...editForm, skinType: e.target.value })}
                      placeholder="e.g. Oily Skin, Dry Skin, All Skin Types"
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none"
                    />
                  </div>

                  {/* Description */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Description</label>
                    <textarea 
                      value={editForm.description} 
                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none h-24 resize-none"
                    />
                  </div>

                  {/* Benefits (Array to Comma Separated) */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Key Benefits</label>
                    <textarea 
                      value={editForm.benefits} 
                      onChange={(e) => setEditForm({ ...editForm, benefits: e.target.value })}
                      placeholder="e.g. Glow skin, Hydration, Removes acne"
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none h-20 resize-none"
                    />
                  </div>

                  {/* How To Use */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">How To Use</label>
                    <textarea 
                      value={editForm.howToUse} 
                      onChange={(e) => setEditForm({ ...editForm, howToUse: e.target.value })}
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none h-24 resize-none"
                    />
                  </div>

                  {/* Ingredients */}
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Ingredients</label>
                    <textarea 
                      value={editForm.ingredients} 
                      onChange={(e) => setEditForm({ ...editForm, ingredients: e.target.value })}
                      className="w-full bg-[#0e1d41] border border-white/20 rounded-xl p-3 text-sm text-white focus:outline-none h-24 resize-none"
                    />
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button 
                      onClick={handleSaveEdit}
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl text-sm font-bold transition-all active:scale-95"
                    >
                      Save Changes ✅
                    </button>
                    <button 
                      onClick={() => setIsEditing(false)}
                      className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl text-sm transition-all active:scale-95"
                    >
                      Cancel ❌
                    </button>
                  </div>
                </div>
              ) : (
                /* 🛍️ AGAR NORMAL MODE HAI: NORMAL DETAILS DIKHAO */
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="text-xs font-bold uppercase tracking-widest text-blue-400 bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">
                        {product.skinType || "All Skin Types"}
                      </span>
                      {/* Edit Toggle Button */}
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="text-xs bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-3 py-1.5 rounded-xl hover:bg-yellow-500 hover:text-black transition-all font-semibold"
                      >
                        Edit Product ✏️
                      </button>
                    </div>
                    <h1 className="text-3xl font-black tracking-wide mt-3 text-white">{product.title}</h1>
                    <p className="text-2xl font-extrabold text-blue-400 mt-2">${product.price}</p>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed border-t border-white/5 pt-4">
                    {product.description}
                  </p>

                  {/* Benefits */}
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

                  {/* How To Use */}
                  {product.howToUse && (
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">How To Use</h3>
                      <p className="text-sm text-gray-300 bg-white/5 p-3.5 rounded-xl border border-white/5 leading-relaxed">
                        {product.howToUse}
                      </p>
                    </div>
                  )}

                  {/* Ingredients */}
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
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 text-sm tracking-wider"
                  >
                    Add to Cart 🛒
                  </button>
                </div>
              )}

            </div>

          </div>
        </div>
      </div>
      
      <Footer />
    </>
  );
}