import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-[#0e1d41] text-white border-t border-white/10 mt-3">
      <div className="  px-6 sm:px-10 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-blue-400">ShopEase</h2>
          <p className="text-sm text-gray-400 mt-3 leading-relaxed">
            Skincare made with love — gentle, effective, and made for everyone.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li className="hover:text-blue-400 transition">Home</li>
            <li className="hover:text-blue-400 transition">Shop</li>
            <li className="hover:text-blue-400 transition">About Us</li>
            <li className="hover:text-blue-400 transition">Contact</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><Link href="#" className="hover:text-blue-400 transition">FAQs</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Shipping Info</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Returns</Link></li>
            <li><Link href="#" className="hover:text-blue-400 transition">Privacy Policy</Link></li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4 mt-2">
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-blue-500 transition"><FaFacebookF /></a>
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-pink-500 transition"><FaInstagram /></a>
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-sky-400 transition"><FaTwitter /></a>
            <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-green-500 transition"><FaWhatsapp /></a>
          </div>
        </div>

      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10 py-4 text-center text-xs sm:text-sm text-gray-500">
        © {new Date().getFullYear()} ShopEase. All rights reserved.
      </div>
    </footer>
  );
}