import Link from 'next/link';
import Footer from '../component/Footer';
export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#0e1d41] p-4 sm:p-8 text-white">
      
      {/* 1. Header Section */}
      <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-wide">Admin Dashboard</h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">Welcome back! Here is what happening today.</p>
        </div>
       <Link href="/dashboard/addproduct">
  <button className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95">
    + Add New Product
  </button>
</Link>
<Link href="/dashboard/showproduct">
  <button className="bg-blue-600 hover:bg-blue-700 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20 active:scale-95">
    Show Products
  </button>
</Link>
      </div>

      {/* 2. Stats Grid (3 Boxes Area) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* Card 1: Total Products */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Products</p>
            <h3 className="text-3xl font-black mt-1">1,248</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xl font-bold">📦</div>
        </div>

        {/* Card 2: Total Revenue */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-md flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Total Revenue</p>
            <h3 className="text-3xl font-black mt-1">$45,230</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center text-green-400 text-xl font-bold">💰</div>
        </div>

        {/* Card 3: Out of Stock */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl shadow-md flex items-center justify-between sm:col-span-2 lg:col-span-1">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Low Stock Items</p>
            <h3 className="text-3xl font-black mt-1 text-red-400">5 Items</h3>
          </div>
          <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 text-xl font-bold">⚠️</div>
        </div>

      </div>

      {/* 3. Main Content: Chart & Table Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Left/Middle: Products Table (Takes 2 Columns) */}
        <div className="lg:col-span-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl overflow-hidden">
          <h2 className="text-lg font-bold mb-4 tracking-wide">Recent Products</h2>
          
          {/* Responsive Table Wrapper */}
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-gray-400 font-semibold">
                  <th className="pb-3">Product Name</th>
                  <th className="pb-3">Category</th>
                  <th className="pb-3 text-right">Price</th>
                  <th className="pb-3 text-right">Stock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                <tr className="hover:bg-white/5 transition-all">
                  <td className="py-4 font-medium">Aloe Vera Hydrating Gel</td>
                  <td className="py-4 text-gray-400">Skincare</td>
                  <td className="py-4 text-right text-blue-400 font-bold">$25.00</td>
                  <td className="py-4 text-right text-green-400 font-semibold">In Stock (45)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="py-4 font-medium">Vitamin C Face Serum</td>
                  <td className="py-4 text-gray-400">Skincare</td>
                  <td className="py-4 text-right text-blue-400 font-bold">$38.00</td>
                  <td className="py-4 text-right text-red-400 font-semibold">Low Stock (3)</td>
                </tr>
                <tr className="hover:bg-white/5 transition-all">
                  <td className="py-4 font-medium">Matte Lip Contour</td>
                  <td className="py-4 text-gray-400">Makeup</td>
                  <td className="py-4 text-right text-blue-400 font-bold">$18.00</td>
                  <td className="py-4 text-right text-green-400 font-semibold">In Stock (120)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Area: Chart Mockup (Takes 1 Column) */}
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-xl">
          <h2 className="text-lg font-bold mb-2 tracking-wide">Sales Analytics</h2>
          <p className="text-xs text-gray-400 mb-6">Monthly sales overview</p>
          
          {/* Static Graph Bars Mockup */}
          <div className="h-48 flex items-end justify-between gap-2 pt-4 px-2 border-b border-l border-white/10">
            <div className="w-full bg-blue-500/40 border border-blue-500/50 rounded-t-md h-[40%] hover:bg-blue-500 transition-all"></div>
            <div className="w-full bg-blue-500/40 border border-blue-500/50 rounded-t-md h-[65%] hover:bg-blue-500 transition-all"></div>
            <div className="w-full bg-blue-500/40 border border-blue-500/50 rounded-t-md h-[50%] hover:bg-blue-500 transition-all"></div>
            <div className="w-full bg-blue-500/80 border border-blue-500 rounded-t-md h-[85%] relative">
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 text-[10px] font-bold bg-blue-600 px-1.5 py-0.5 rounded text-white">Peak</span>
            </div>
            <div className="w-full bg-blue-500/40 border border-blue-500/50 rounded-t-md h-[30%] hover:bg-blue-500 transition-all"></div>
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 mt-2 px-1">
            <span>Jan</span>
            <span>Feb</span>
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
          </div>
        </div>

      </div>
<Footer/>
    </div>
  );
}