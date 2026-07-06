'use client';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import skincare4Img from "../../../../images/skincare4.webp";
import skincare5Img from "../../../../images/skincare5.jpg";
import skincare6Img from "../../../../images/skincare6.jpg";
import skincare7Img from "../../../../images/skincare7.jpg";
import skincare8Img from "../../../../images/skincare8.jpg";
import skincare9Img from "../../../../images/skincare9.jpg";
import skincare10Img from "../../../../images/skincare10.webp";
import skincare11Img from "../../../../images/skincare11.jpg";
import Footer from '../../../component/Footer';

const SKINCARE_PRODUCTS = [
  { 
    id: 1, 
    title: "Hydrating Hyaluronic Serum", 
    price: 25, 
    description: "Deeply hydrates the skin, locking in moisture for a plump, youthful, and dewy glow.",
    skinType: "All Skin Types (Best for Dry Skin)",
    benefits: ["Intense 24-hour hydration", "Plumps fine lines & wrinkles", "Improves skin elasticity"],
    howToUse: "Apply 3-4 drops to clean, damp face and neck morning and night. Gently pat into the skin.",
    ingredients: "Purified Water, Sodium Hyaluronate, Phenoxyethanol, Ethylhexylglycerin, Vitamin B5.",
    img:skincare4Img 
  },
  { 
    id: 2, 
    title: "Vitamin C Glow Cream", 
    price: 32, 
    description: "Brightens dark spots and boosts overall radiance for an even-toned, glowing skin look.",
    skinType: "Normal, Combination & Dull Skin",
    benefits: ["Fades dark spots & hyperpigmentation", "Boosts collagen production", "Protects against environmental pollution"],
    howToUse: "Take a dime-sized amount and massage gently onto cleansed skin during your morning routine.",
    ingredients: "L-Ascorbic Acid (Vitamin C), Shea Butter, Glycerin, Aloe Vera Extract, Vitamin E.",
    img:skincare5Img 
  },
  { 
    id: 3, 
    title: "Gentle Tea Tree Cleanser", 
    price: 18, 
    description: "Removes excess oil, makeup, and dirt while soothing acne-prone skin types without drying it out.",
    skinType: "Oily & Acne-Prone Skin",
    benefits: ["Controls excess sebum and oil", "Reduces active acne breakouts", "Deep cleanses clogged pores"],
    howToUse: "Massage a small amount onto wet skin in circular motions, then rinse thoroughly with lukewarm water.",
    ingredients: "Tea Tree Oil, Salicylic Acid, Witch Hazel, Aqua, Coco-Glucoside.",
    img:skincare6Img 
  },
  { 
    id: 4, 
    title: "Retinol Anti-Aging Night Serum", 
    price: 45, 
    description: "Reduces fine lines and speeds up skin cell renewal overnight for a smoother texture.",
    skinType: "Mature & Normal Skin Types",
    benefits: ["Visibly reduces fine lines & wrinkles", "Smooths rough skin texture", "Fades acne scars over time"],
    howToUse: "Apply 2-3 drops only at night on dry skin. Follow with a heavy moisturizer. Use sunscreen the next day.",
    ingredients: "Pure Retinol (0.5%), Squalane, Caprylic Triglyceride, Jojoba Oil, Ceramides.",
    img:skincare7Img 
  },
  { 
    id: 5, 
    title: "Niacinamide Pore Tightener", 
    price: 22, 
    description: "Minimizes the appearance of large pores and balances sebum production for a matte look.",
    skinType: "Oily, Combination & Sensitive Skin",
    benefits: ["Tightens large, visible pores", "Reduces skin redness & inflammation", "Regulates skin's natural oil barrier"],
    howToUse: "Apply a few drops after cleansing and toning, before your moisturizer, morning or night.",
    ingredients: "Niacinamide (10%), Zinc PCA (1%), Allantoin, Aqua, Xanthan Gum.",
    img:skincare8Img 
  },
  { 
    id: 6, 
    title: "Soothing Aloe Vera Gel", 
    price: 15, 
    description: "Calms irritated or sunburned skin with its lightweight, instant-cooling formula.",
    skinType: "Sensitive & Irritated Skin",
    benefits: ["Soothes sunburns and rashes", "Provides lightweight oil-free hydration", "Calms skin redness instantly"],
    howToUse: "Apply generously to face and body whenever the skin feels dry, irritated, or hot.",
    ingredients: "Organic Aloe Barbadensis Leaf Juice (99%), Carbomer, Tocopheryl Acetate (Vitamin E).",
    img:skincare9Img 
  },
  { 
    id: 7, 
    title: "Ceramide Barrier Repair Fluid", 
    price: 38, 
    description: "Strengthens and repairs the skin's damaged moisture barrier against external stressors.",
    skinType: "Extremely Dry, Damaged & Flaky Skin",
    benefits: ["Restores damaged skin barrier", "Locks in deep moisture", "Prevents flakiness and itching"],
    howToUse: "Smooth smoothly over the face and neck after your serums. Can be used morning and night.",
    ingredients: "Ceramide NP, Ceramide AP, Cholesterol, Phytosphingosine, Glycerin, Hydrogenated Lecithin.",
    img:skincare10Img 
  },
  { 
    id: 8, 
    title: "Exfoliating AHA/BHA Toner", 
    price: 28, 
    description: "Gently sweeps away dead skin cells to reveal smoother skin texture and clear blackheads.",
    skinType: "Combination, Oily & Dull Skin",
    benefits: ["Gently removes dead skin cells", "Clears blackheads and whiteheads", "Improves dull skin complexion"],
    howToUse: "Pour onto a cotton pad and sweep across the face after cleansing. Use 2-3 times a week at night.",
    ingredients: "Glycolic Acid (AHA), Salicylic Acid (BHA), Lactic Acid, Rose Water, Aqua.",
    img:skincare11Img 
  },
 
    
];

export default function ProductDetailPage() {
  const { id } = useParams(); 
  const router = useRouter();

  // 🔍 Pure Array me se SIRF aik matched product nikalna:
  const product = SKINCARE_PRODUCTS.find((p) => p.id === parseInt(id));

  if (!product) {
    return <div className="text-white p-10 text-center">Product not found!</div>;
  }

  return (
    <>
    <div className="pt-28 px-6 min-h-screen bg-[#0e1d41] text-white pb-12">
      <div className="max-w-5xl mx-auto">
        
        {/* ⬅️ Back Button */}
        <button 
          onClick={() => router.back()} 
          className="mb-6 text-sm font-semibold text-blue-400 hover:text-blue-300 transition border border-white p-2"
        >
          ← Back to All Products
        </button>

        {/* 💡 Rich Detail Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white/10 backdrop-blur-md p-6 md:p-10 rounded-3xl border border-white/10 shadow-2xl">
          
          {/* Left Side: Product Image */}
          <div className="relative w-full h-75 md:h-112.5 rounded-2xl overflow-hidden bg-white/5 border border-white/10 shadow-inner">
            <Image 
              src={product.img} 
              alt={product.title} 
              fill 
              className="object-cover" 
            />
          </div>

          {/* Right Side: Detailed Info */}
          <div className="flex flex-col justify-between">
            
              {/* Category & Skin Type Tag */}
              <div className="flex flex-wrap gap-2 items-center ">
                <span className="text-xs bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full border border-blue-500/30 font-bold uppercase tracking-wider">
                  Skin Care
                </span>
                <span className="text-xs bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-500/30 font-medium">
                  ✨ {product.skinType}
                </span>
              </div>

              {/* Title & Price */}
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-wide mt-4">{product.title}</h1>
              <p className="text-3xl font-black italic text-blue-500 mt-2">${product.price}</p>
              
              <div className="w-full h-px bg-white/10 my-4"></div>

              {/* Main Description */}
              <p className="text-gray-300 text-sm leading-relaxed italic mb-4">{product.description}</p>

              {/* ✨ Key Benefits Bullet Points */}
              <div className="mb-4">
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-wide">Key Benefits:</h3>
                <ul className="list-disc pl-5 mt-1 text-xs text-gray-200 space-y-1">
                  {product.benefits?.map((benefit, index) => (
                    <li key={index}>{benefit}</li>
                  ))}
                </ul>
              </div>

              {/* 🧴 How to Use Section */}
              <div className="mb-4">
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-wide">How to Use:</h3>
                <p className="text-xs text-gray-200 mt-1 italic bg-white/5 p-2 rounded-lg border border-white/5">
                  {product.howToUse}
                </p>
              </div>

              {/* 🔬 Ingredients Section */}
              <div>
                <h3 className="text-sm font-bold text-blue-300 uppercase tracking-wide">Ingredients:</h3>
                <p className="text-xs text-gray-400 mt-1 leading-relaxed tracking-wide">
                  {product.ingredients}
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
  
     <div className='mt-0.5'>
               <Footer />
         </div>
         </>
  );
}