'use client';

import { useCart } from "@/context/CartContext";
import Link from "next/link";
import Navbar from "../component/Navbar"; // Agar path mukhtalif ho to adjust kar lein
import Footer from "../component/Footer";

export default function CartPage() {
  const { cartItems, removeFromCart, clearCart } = useCart();

const {  addToCart, decreaseQuantity} = useCart();

  // 2. Phir total bill calculate karein (Sirf EK baar)
  const totalPrice = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  return (
    <>
      <Navbar />
      
      <div className="pt-28 px-4 md:px-6 min-h-screen bg-[#0e1d41] text-white pb-12">
        <div className="max-w-5xl mx-auto">
          
          <h1 className="text-3xl font-extrabold tracking-wide mb-8 bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
            Your Shopping Cart 🛒
          </h1>

          {cartItems.length === 0 ? (
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-12 text-center max-w-xl mx-auto shadow-xl mt-12">
              <div className="text-6xl mb-4">🛒</div>
              <h2 className="text-xl font-bold mb-2">Your Cart is empty</h2>
              <p className="text-sm text-gray-300 mb-6">
              Select your skin care product
              </p>
              <Link href="/user/product" className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-blue-700 transition-all">
                See your product
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* Left Column: Items List */}
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => (
                  <div 
                    key={item.id} 
                    className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5 shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-white tracking-wide">{item.title}</h3>
                      <p className="text-sm text-blue-400 font-medium mt-1">
                        ${item.price} each
                      </p>
                    </div>

                    {/* ➕ / ➖ Quantity Controls Section */}
                    <div className="flex items-center gap-3 bg-white/5 border border-white/10 p-1.5 rounded-xl">
                      <button 
                        onClick={() => decreaseQuantity(item.id)}
                        className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition active:scale-90 text-lg font-bold text-gray-300"
                      >
                        -
                      </button>
                      <span className="w-6 text-center font-bold text-sm">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => addToCart(item)} // addToCart khud hi +1 kar deta hai!
                        className="w-8 h-8 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition active:scale-90 text-lg font-bold text-gray-300"
                      >
                        +
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-white/5">
                      <span className="text-xl font-black text-white w-20 text-right">
                        ${item.price * item.quantity}
                      </span>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-400 hover:text-red-300 text-xs font-semibold bg-red-500/10 border border-red-500/20 px-3 py-1.5 rounded-xl hover:bg-red-500/20 transition-all"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex justify-start">
                  <button onClick={clearCart} className="text-xs text-gray-400 hover:text-white border border-white/10 px-4 py-2 rounded-xl hover:bg-white/5 transition-all">
                    Clear All Items
                  </button>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <div className="bg-white/15 backdrop-blur-lg border border-white/20 rounded-2xl p-6 shadow-xl lg:sticky lg:top-28">
                <h2 className="text-lg font-bold border-b border-white/10 pb-3 mb-4 tracking-wide">
                  Order Summary
                </h2>
                <div className="space-y-3 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-green-400">
                    <span>Shipping</span>
                    <span>FREE</span>
                  </div>
                  <div className="border-t border-white/10 pt-3 mt-4 flex justify-between text-white font-extrabold text-lg">
                    <span>Total Bill:</span>
                    <span className="text-blue-400">${totalPrice}</span>
                  </div>
                </div>
                <button onClick={() => alert("Proceeding to checkout...")} className="w-full bg-blue-600 text-white font-bold py-3.5 rounded-xl mt-6 shadow-lg hover:bg-blue-700 transition-all text-sm tracking-wider">
                  Proceed to Checkout 💳
                </button>
              </div>

            </div>
          )}

        </div>
      </div>

      <Footer />
    </>
  );
}