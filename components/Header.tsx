
import React from 'react';
import { Search, ChevronDown, Bell } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white rounded-2xl p-4 flex items-center justify-between shadow-sm w-full transition-all">
      <div className="flex items-center gap-2 pl-2 md:pl-4">
        <div className="w-8 h-8 bg-[#A4DFCC] rounded-lg shrink-0"></div>
        <span className="text-lg md:text-xl font-bold text-[#0F172A] tracking-tight">Aptivo</span>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="relative hidden lg:block">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search curricula..." 
            className="pl-12 pr-4 py-2 bg-[#F8FAFC] border-none rounded-xl text-sm w-48 xl:w-64 focus:ring-2 focus:ring-[#A4DFCC]/20 outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <button className="p-2 text-slate-400 hover:text-[#0F172A] transition-colors relative shrink-0">
            <Bell size={20} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full border-2 border-white"></span>
          </button>
          
          <div className="h-8 w-px bg-slate-100 mx-1 md:mx-2"></div>
          
          <div className="flex items-center gap-2 md:gap-3 pr-2 md:pr-4 cursor-pointer hover:bg-slate-50 p-1 rounded-xl transition-colors group shrink-0">
            <img 
              src="https://picsum.photos/seed/aptivo-alex/100/100" 
              alt="Profile" 
              className="w-8 h-8 rounded-full shadow-sm"
            />
            <div className="hidden sm:block">
              <p className="text-xs font-bold text-[#0F172A]">Alex Chen</p>
              <p className="text-[10px] text-slate-400 font-medium">Premium Plan</p>
            </div>
            <ChevronDown size={14} className="text-slate-400 hidden sm:block" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
