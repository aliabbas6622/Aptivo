
import React from 'react';
import { UI_SYSTEM } from '../constants';

const { SPACING, RADIUS, SHADOW, HOVER } = UI_SYSTEM;

interface ChildrenProps {
  children: React.ReactNode;
  className?: string;
}

export const PageHeading: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="mb-6 md:mb-8 transition-all">
    <h1 className="text-xl md:text-2xl font-bold text-[#0F172A] leading-tight tracking-tight">{title}</h1>
    <p className="text-slate-400 text-sm md:text-base font-medium">{subtitle}</p>
  </div>
);

export const Card: React.FC<ChildrenProps & { noHover?: boolean }> = ({ children, className = "", noHover = false }) => (
  <div className={`bg-[#F8FAFC] ${SPACING.CARD_PAD} ${RADIUS} ${SHADOW} ${noHover ? '' : HOVER} ${className} transition-all duration-300`}>
    {children}
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'accent' | 'danger' }> = ({ 
  children, 
  variant = 'primary', 
  className = "", 
  ...props 
}) => {
  const variants = {
    primary: "bg-[#0F172A] text-white hover:bg-[#1E293B]",
    secondary: "bg-white text-[#0F172A] hover:bg-slate-50 shadow-sm border border-slate-100",
    accent: "bg-[#A4DFCC] text-[#0F172A] hover:bg-[#8ED4BE]",
    danger: "bg-red-50 text-red-600 hover:bg-red-100"
  };
  
  return (
    <button 
      className={`px-5 py-3 md:px-5 md:py-2.5 ${RADIUS} text-xs md:text-sm font-bold transition-all duration-150 flex items-center justify-center gap-2 active:scale-95 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const IconBox: React.FC<ChildrenProps & { variant?: 'slate' | 'white' | 'dark' | 'accent' }> = ({ 
  children, 
  variant = 'white', 
  className = "" 
}) => {
  const variants = {
    slate: "bg-slate-50",
    white: "bg-white shadow-sm",
    dark: "bg-[#0F172A]",
    accent: "bg-[#A4DFCC]/10"
  };
  
  return (
    <div className={`w-10 h-10 md:w-12 md:h-12 ${RADIUS.replace('2xl', 'lg')} flex items-center justify-center shrink-0 ${variants[variant]} ${className} transition-all`}>
      {children}
    </div>
  );
};

export const Badge: React.FC<ChildrenProps & { color?: string }> = ({ children, className = "", color = "text-[#A4DFCC]" }) => (
  <span className={`text-[10px] md:text-xs font-bold uppercase tracking-widest ${color} ${className} transition-all`}>
    {children}
  </span>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    {...props}
    className={`w-full bg-white border border-slate-100 rounded-xl py-3 px-4 text-sm shadow-sm focus:ring-2 focus:ring-[#A4DFCC]/20 outline-none transition-all placeholder:text-slate-400 ${props.className}`}
  />
);

export const TabSwitcher: React.FC<{ tabs: string[], active: string, onChange: (t: string) => void }> = ({ tabs, active, onChange }) => (
  <div className={`flex flex-wrap gap-1 md:gap-2 p-1.5 bg-slate-100 ${RADIUS.replace('2xl', 'xl')} w-full md:w-fit transition-all`}>
    {tabs.map(tab => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`flex-1 md:flex-none px-4 py-2.5 md:px-5 md:py-2 text-[10px] md:text-xs font-bold uppercase tracking-wider rounded-xl transition-all ${
          active === tab ? 'bg-white text-[#0F172A] shadow-sm' : 'text-slate-400 hover:text-slate-600'
        }`}
      >
        {tab}
      </button>
    ))}
  </div>
);
