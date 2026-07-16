'use client';
import Link from 'next/link';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from "@/context/CartContext";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../../../firebase";
import { FaShoppingCart, FaUserCircle, FaSignOutAlt, FaBars, FaTimes, FaHome } from 'react-icons/fa';
import { FiPackage } from 'react-icons/fi';

// 👇 Hydration Helper functions jo component ke bahar hone chahiye
const emptySubscribe = () => () => {};
const getSnapshot = () => true;        // Browser/Client par 'true' dega
const getServerSnapshot = () => false;  // Server side par 'false' dega

export default function Navbar() {
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { cartItems } = useCart();
  const totalItemsCount = cartItems ? cartItems.reduce((total, item) => total + item.quantity, 0) : 0;

  // 🔥 Bina kisi warning aur crash ke check karega ke hum client par hain ya nahi
  const isClient = useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot);

  // Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser({ name: user.displayName || "User", photoURL: user.photoURL });
      } else {
        setCurrentUser(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Scroll Listener
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] max-w-350 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0e1d41] shadow-xl py-3'
          : 'bg-[#0e1d41] shadow-lg py-4'
      } border border-white/10 px-5 sm:px-8 mt-3`}
    >
      <div className="flex justify-between items-center">

        {/* Left: Brand + Home */}
        <div className="flex items-center gap-2">
          <Link href="/home" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center font-bold text-white text-sm shadow-md group-hover:scale-105 transition-transform">
              SE
            </div>
            <span className="text-lg sm:text-xl font-bold tracking-wide text-white group-hover:text-blue-300 transition">
              ShopEase
            </span>
          </Link>

          <span className="hidden sm:inline text-white/20 mx-2">|</span>

          <Link
            href="/user"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-blue-300 transition-colors px-3 py-1.5 rounded-full hover:bg-white/5"
          >
            <FaHome className="text-xs" />
            Home
          </Link>
          <Link
            href="/user/product"
            className="hidden sm:flex items-center gap-1.5 text-sm font-medium text-gray-300 hover:text-blue-300 transition-colors px-3 py-1.5 rounded-full hover:bg-white/5"
          >
            <FiPackage className="text-xs" />
            Product
          </Link>
        </div>

        {/* Right: Cart, User, Logout (Desktop View) */}
        <div className="hidden md:flex items-center gap-2">
          <Link href="/cart" className="relative p-2.5 rounded-full hover:bg-white/10 transition-colors group inline-block">
            <FaShoppingCart className="text-lg text-gray-300 group-hover:text-blue-300 transition" />
            
            {/* 🔥 Pehle check karega ke hum browser (client) par hain, phir badge dikhayega */}
            {isClient && totalItemsCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold text-white animate-pulse">
                {totalItemsCount}
              </span>
            )}
          </Link>

          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full ml-2">
            <FaUserCircle className="text-lg text-blue-300" />
            <span className="text-sm font-medium text-gray-200">
              {loading ? "..." : currentUser ? currentUser.name : "Guest"}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="p-2.5 rounded-full hover:bg-red-500/20 transition-colors group ml-1"
            title="Logout"
          >
            <FaSignOutAlt className="text-gray-300 group-hover:text-red-400 transition" />
          </button>
        </div>

        {/* Mobile: Cart + Hamburger Menu */}
        <div className="flex items-center gap-3 md:hidden">
          {/* 🔥 Link set kar diya taake mobile user cart page par ja sake */}
          <Link href="/cart" className="relative p-2 rounded-full hover:bg-white/10 transition">
            <FaShoppingCart className="text-lg text-gray-300" />
            {/* 🔥 Mobile badge ko bhi client check ke sath reactive bana diya (mismatch se bachne ke liye) */}
            {isClient && totalItemsCount > 0 && (
              <span className="absolute top-0 right-0 bg-red-500 text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold text-white animate-pulse">
                {totalItemsCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 rounded-full hover:bg-white/10 transition focus:outline-none"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes className="text-lg" /> : <FaBars className="text-lg" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${menuOpen ? 'max-h-60 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
        <div className="flex flex-col gap-2 border-t border-white/10 pt-4 pb-1">

          <Link
            href="/user"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-2 text-sm font-medium text-gray-200 hover:text-blue-300 hover:bg-white/5 transition px-3 py-2 rounded-lg"
          >
            <FaHome /> Home
          </Link>

          <div className="flex items-center gap-2 px-3 py-2">
            <FaUserCircle className="text-lg text-blue-300" />
            <span className="text-sm font-medium text-gray-200">
              {loading ? "..." : currentUser ? currentUser.name : "Guest"}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm font-medium text-red-300 hover:bg-red-500/10 transition px-3 py-2 rounded-lg w-full"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
}