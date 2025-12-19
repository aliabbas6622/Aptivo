
import React from 'react';
import { NAV_ITEMS, ADMIN_NAV_ITEMS } from '../constants';
import { PieChart, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';
import { NavItem } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isCollapsed = false, onToggle }) => {
  const NavButton: React.FC<{ item: NavItem }> = ({ item }) => (
    <button 
      onClick={() => setActiveTab(item.id)}
      title={isCollapsed ? item.label : undefined}
      className={`w-full flex items-center ${isCollapsed ? 'justify-center' : 'gap-4'} px-4 py-3 rounded-xl transition-all duration-150 group
        ${activeTab === item.id 
          ? 'bg-[#F8FAFC] text-[#0F172A] font-semibold' 
          : 'text-slate-500 hover:bg-slate-50 hover:text-[#0F172A]'}`}
    >
      <span className={`${activeTab === item.id ? 'text-[#A4DFCC]' : 'text-slate-400 group-hover:text-slate-600'}`}>
        {item.icon}
      </span>
      {!isCollapsed && <span className="text-sm whitespace-nowrap">{item.label}</span>}
    </button>
  );

  return (
    <aside className="h-full flex flex-col gap-6 md:gap-8">
      <nav className="bg-white rounded-2xl shadow-sm p-4 md:p-6 space-y-1 relative group">
        {/* Toggle Button for Desktop/Tablet */}
        <button 
          onClick={onToggle}
          className="absolute -right-3 top-6 w-6 h-6 bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-sm text-slate-400 hover:text-[#A4DFCC] transition-colors z-10 hidden md:flex"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <p className={`px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2 ${isCollapsed ? 'text-center' : ''}`}>
          {isCollapsed ? '•••' : 'General'}
        </p>
        
        <div className={`flex ${isCollapsed ? 'flex-col' : 'flex-col sm:flex-row md:flex-col'} gap-1`}>
          {NAV_ITEMS.map((item) => <NavButton key={item.id} item={item} />)}
        </div>
        
        <div className="pt-4 mt-4 border-t border-slate-50">
          <p className={`px-4 text-[10px] font-bold text-slate-300 uppercase tracking-widest mb-2 flex items-center ${isCollapsed ? 'justify-center' : 'gap-2'}`}>
            {isCollapsed ? <ShieldCheck size={12} /> : <><ShieldCheck size={12} /> Management</>}
          </p>
          <div className={`flex ${isCollapsed ? 'flex-col' : 'flex-col sm:flex-row md:flex-col'} gap-1`}>
            {ADMIN_NAV_ITEMS.map((item) => <NavButton key={item.id} item={item} />)}
          </div>
        </div>
      </nav>

      {/* Analytics Card - Only visible when expanded */}
      {!isCollapsed && (
        <div className="bg-white rounded-2xl shadow-sm p-6 hidden md:block">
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
      )}
    </aside>
  );
};

export default Sidebar;
