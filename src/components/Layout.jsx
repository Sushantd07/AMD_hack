import React from 'react';
import { LayoutDashboard, UserCircle, Mic, History, Settings } from 'lucide-react';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-healthcare-light flex flex-col md:flex-row text-gray-100">
      {/* Mobile Header */}
      <header className="md:hidden bg-surface-card px-4 py-4 flex justify-between items-center border-b border-white/5 z-50">
        <h1 className="text-xl font-bold text-white tracking-tight">ICARE <span className="text-healthcare-teal">Nutri-Voice</span></h1>
        <button className="p-2 rounded-full hover:bg-white/5 text-gray-400">
          <Settings size={20} />
        </button>
      </header>

      {/* Sidebar - Desktop */}
      <nav className="fixed bottom-0 left-0 right-0 md:relative md:w-64 bg-[#0d0f12] md:min-h-screen border-t md:border-t-0 md:border-r border-white/5 px-4 py-6 z-50 flex md:flex-col justify-around md:justify-start gap-4">
        <h1 className="hidden md:block text-2xl font-bold text-white mb-10 tracking-tight">
          ICARE <br />
          <span className="text-healthcare-teal">Nutri-Voice</span>
        </h1>
        
        <NavItem icon={<LayoutDashboard size={20} />} label="Dashboard" active />
        <NavItem icon={<Mic size={20} />} label="Log Meal" />
        <NavItem icon={<History size={20} />} label="History" />
        <NavItem icon={<UserCircle size={20} />} label="Profile" />
        
        <div className="hidden md:block mt-auto pt-6 border-t border-white/5">
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-4 md:px-10 py-8 pb-24 md:pb-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false }) => (
  <button className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 w-full ${
    active 
      ? 'bg-healthcare-teal text-white shadow-lg shadow-healthcare-teal/20' 
      : 'text-gray-500 hover:bg-white/5 hover:text-white'
  }`}>
    {icon}
    <span className="hidden md:block font-medium">{label}</span>
  </button>
);

export default Layout;
