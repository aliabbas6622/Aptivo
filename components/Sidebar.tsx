
import React from 'react';
import { NAV_ITEMS, ADMIN_NAV_ITEMS } from '../constants';
import { PieChart, ShieldCheck } from 'lucide-react';
import { NavItem } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  // Fix: Defining NavButton as React.FC ensures it correctly handles the 'key' prop from JSX.IntrinsicAttributes
  const NavButton: React.FC<{ item: NavItem }> = ({ item }) => (
    <button 
      onClick={() => setActiveTab(item.id)}
      className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-150 group
        ${activeTab === item.id 
          ? 'bg-[#F8FAFC] text-[#0F172A] font-semibold' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-[#0F172A]'}`}
    >
      <span className={`${activeTab === item.id ? 'text-[#A4DFCC]' : 'text-slate-400 group-hover:text-slate-600'}`}>
        {item.icon}
      </span>
      <span className="text-sm">{item.label}</span>
    </button>
  );

  return (
    <aside className="w-full md:w-64 flex flex-col gap-8 shrink-0">
      <nav className="bg-white rounded-2xl shadow-sm p-6 space-y-1">
        <p className="px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2">General</p>
        {/* Fix: Properly mapping over NAV_ITEMS using the NavButton component with a key */}
        {NAV_ITEMS.map((item) => <NavButton key={item.id} item={item} />)}
        
        <div className="pt-4 mt-4 border-t border-slate-50">
          <p className="px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2 flex items-center gap-2">
            <ShieldCheck size={12} /> Management
          </p>
          {/* Fix: Properly mapping over ADMIN_NAV_ITEMS using the NavButton component with a key */}
          {ADMIN_NAV_ITEMS.map((item) => <NavButton key={item.id} item={item} />)}
        </div>
      </nav>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-sm font-semibold text-[#0F172A] mb-6">Progress Analytics</h3>
        <div className="relative flex items-center justify-center mb-6">
          <svg className="w-32 h-32 transform -rotate-90">
            <circle cx="64" cy="64" r="52" stroke="#F1F5F9" strokeWidth="8" fill="transparent" />
            <circle
              cx="64" cy="64" r="52" stroke="#A4DFCC" strokeWidth="8" fill="transparent"
              strokeDasharray={326.7} strokeDashoffset={326.7 * (1 - 0.75)} strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center rotate-90">
            <span className="text-2xl font-bold text-[#0F172A]">75%</span>
          </div>
          <div className="absolute right-0 bottom-0 p-2 bg-[#F8FAFC] rounded-full shadow-sm">
            <PieChart size={16} className="text-[#A4DFCC]" />
          </div>
        </div>
        <div className="text-center space-y-1">
          <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Overall Accuracy</p>
          <p className="text-xs text-slate-500 font-medium">150 Hours Spent</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
