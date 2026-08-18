import { useState } from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#f4f9f5] text-slate-800 font-sans selection:bg-emerald-200">
      <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
      
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Container - Mobile Responsive (< md) & Full Desktop View (>= md) */}
      <main className="pt-20 pb-28 md:pb-16 px-4 sm:px-6 md:px-8 max-w-md md:max-w-4xl lg:max-w-6xl xl:max-w-7xl mx-auto min-h-screen">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>
      
      <BottomNav />
    </div>
  );
}
