'use client';

import { useState } from 'react';
import Link from 'next/link';
// Firebase database connection
import { db } from '../../../../firebase'; 
import { collection, addDoc } from 'firebase/firestore';

export default function AddProductPage() {
  // 1. Saari advanced detail fields ki states
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [imgUrl, setImgUrl] = useState('');
  const [skinType, setSkinType] = useState('');
  const [benefits, setBenefits] = useState(''); // Comma separated input ke liye
  const [howToUse, setHowToUse] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [loading, setLoading] = useState(false);
const [notification, setNotification] = useState({ type: '', message: '' });
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const productsRef = collection(db, 'products');

      // 2. Comma separated text ko array mein badalne ki logic
      const benefitsArray = benefits
        ? benefits.split(',').map(item => item.trim()).filter(item => item !== '')
        : [];

      // 3. Pura comprehensive data object jo aapne manga tha
      const nayaProduct = {
        title: title,
        price: Number(price),
        description: description,
        img: imgUrl || "https://images.unsplash.com/photo-1608248597481-496100c80836?w=500",
        skinType: skinType || "All Skin Types",
        benefits: benefitsArray, // Firebase mein array ban kar jayega
        howToUse: howToUse,
        ingredients: ingredients,
        createdAt: new Date()
      };

      // Firebase cloud par save kar diya
      await addDoc(productsRef, nayaProduct);

     setNotification({ 
    type: 'success', 
    message: `Mubarak ho! "${title}" saari details ke sath save ho gaya! 🎉` 
  });

      // Form khali karne ke liye reset keys
      setTitle('');
      setPrice('');
      setDescription('');
      setImgUrl('');
      setSkinType('');
      setBenefits('');
      setHowToUse('');
      setIngredients('');

    } catch (error) {
      console.error("Firebase mein data daalne mein error:", error);
    setNotification({ 
    type: 'error', 
    message: "Oops! Connection fail ho gaya. Dobara koshish karein." 
  });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0e1d41] flex items-center p-6 text-white pt-12 pb-12">
      {/* Container Thoda Bara Kiya Taake Inputs Sahi Adjust Hon */}
      <div className="w-full max-w-7xl bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-xl">
        
        <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-3">
          <h2 className="text-xl font-bold tracking-wide">➕ Add Premium Product</h2>
          <Link href="/dashboard" className="text-xs text-gray-400 hover:text-white transition-all">
            ← Back
          </Link>
        </div>
        {/* 📢 Notification Box */}
{notification.message && (
  <div className={`p-4 rounded-xl text-sm font-semibold mb-4 border transition-all ${
    notification.type === 'success' 
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
      : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  }`}>
    {notification.message}
  </div>
)}
        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Row 1: Title & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Product Title</label>
              <input 
                type="text" required value={title} onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Hydrating Hyaluronic Serum" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Price ($)</label>
              <input 
                type="number" required value={price} onChange={(e) => setPrice(e.target.value)}
                placeholder="e.g., 25" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Row 2: Image URL & Skin Type */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Image URL</label>
              <input 
                type="text" value={imgUrl} onChange={(e) => setImgUrl(e.target.value)}
                placeholder="Paste direct direct link here" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Skin Type</label>
              <input 
                type="text" value={skinType} onChange={(e) => setSkinType(e.target.value)}
                placeholder="e.g., All Skin Types (Best for Dry Skin)" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Short Description</label>
            <textarea 
              required value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Deeply hydrates the skin, locking in moisture for a plump glow..." rows="2"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
            />
          </div>

          {/* Key Benefits */}
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Key Benefits (Separate with commas)</label>
            <input 
              type="text" value={benefits} onChange={(e) => setBenefits(e.target.value)}
              placeholder="e.g., Intense 24-hour hydration, Plumps fine lines, Boosts glow" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>

          {/* How To Use */}
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">How To Use</label>
            <textarea 
              value={howToUse} onChange={(e) => setHowToUse(e.target.value)}
              placeholder="Apply 3-4 drops to clean face and neck morning and night..." rows="2"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Ingredients</label>
            <textarea 
              value={ingredients} onChange={(e) => setIngredients(e.target.value)}
              placeholder="Purified Water, Sodium Hyaluronate, Vitamin B5..." rows="2"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
            />
          </div> 
</div>
          {/* Ingredients
          <div>
            <label className="block text-xs font-semibold text-gray-400 mb-1.5 uppercase tracking-wider">Ingredients</label>
            <textarea 
              value={ingredients} onChange={(e) => setIngredients(e.target.value)}
              placeholder="Purified Water, Sodium Hyaluronate, Vitamin B5..." rows="2"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-blue-500 transition-all resize-none"
            />
          </div> */}

          {/* Submit Button */}
          <button 
            type="submit" disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all text-sm tracking-wider mt-4"
          >
            {loading ? "Saving Premium Product... ⏳" : "Save Full Product to Firebase 🚀"}
          </button>

        </form>

      </div>
    </div>
  );
}

