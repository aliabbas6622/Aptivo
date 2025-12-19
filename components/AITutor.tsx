
import React from 'react';
import { BrainCircuit, Send, Sparkles } from 'lucide-react';
import { PageHeading, IconBox, Card, Badge } from './Shared';
import { UI_SYSTEM } from '../constants';

const AITutor: React.FC = () => {
  const { SPACING, RADIUS, SHADOW } = UI_SYSTEM;

  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-start mb-2">
        <PageHeading 
          title="AI Smart Tutor" 
          subtitle="Instant explanations and step-by-step solutions for any topic." 
        />
        <Badge className="mt-2 flex items-center gap-1 bg-[#A4DFCC]/10 px-2 py-1 rounded-lg">
          <Sparkles size={10} /> v2.4 Active
        </Badge>
      </div>

      <Card noHover className={`flex-1 flex flex-col overflow-hidden bg-[#F8FAFC] ${SPACING.CARD_PAD} relative`}>
        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2 mb-6 custom-scrollbar">
          <div className="flex gap-4 max-w-[85%] sm:max-w-[70%]">
            <IconBox variant="dark" className="w-8 h-8 rounded-lg shrink-0">
              <BrainCircuit size={16} className="text-[#A4DFCC]" />
            </IconBox>
            <div className={`bg-white p-4 ${RADIUS} rounded-tl-none ${SHADOW} text-xs md:text-sm text-[#0F172A] leading-relaxed`}>
              Hello Alex! I've analyzed your recent performance in Organic Chemistry. Would you like to review the Tollen's test mechanisms or try a quick practice quiz?
            </div>
          </div>

          <div className="flex gap-4 max-w-[85%] sm:max-w-[70%] ml-auto flex-row-reverse">
            <div className="w-8 h-8 bg-[#A4DFCC] rounded-lg shrink-0 overflow-hidden shadow-sm">
               <img src="https://picsum.photos/seed/aptivo-alex/100/100" alt="User" />
            </div>
            <div className={`bg-[#0F172A] p-4 ${RADIUS} rounded-tr-none ${SHADOW} text-xs md:text-sm text-white leading-relaxed`}>
              Can you explain the difference between Tollen's and Fehling's tests?
            </div>
          </div>

          <div className="flex gap-4 max-w-[85%] sm:max-w-[70%]">
            <IconBox variant="dark" className="w-8 h-8 rounded-lg shrink-0">
              <BrainCircuit size={16} className="text-[#A4DFCC]" />
            </IconBox>
            <div className={`bg-white p-4 ${RADIUS} rounded-tl-none ${SHADOW} text-xs md:text-sm text-[#0F172A] leading-relaxed`}>
              <p className="mb-2 font-bold">Great question!</p>
              <p className="mb-2">1. **Tollen's Test**: Uses ammoniacal silver nitrate. Aldehydes reduce Ag+ to metallic silver (silver mirror).</p>
              <p>2. **Fehling's Test**: Uses copper(II) ions in alkaline solution. Aldehydes reduce Cu2+ to a reddish-brown precipitate of Cu2O.</p>
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="relative mt-auto">
          <input 
            type="text" 
            placeholder="Ask anything about your curricula..." 
            className={`w-full bg-white border-none ${RADIUS} py-3.5 pl-5 pr-14 text-sm shadow-sm focus:ring-2 focus:ring-[#A4DFCC]/20 outline-none transition-all placeholder:text-slate-400`}
          />
          <button className={`absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-[#0F172A] text-white ${RADIUS.replace('2xl', 'lg')} hover:bg-[#1E293B] transition-colors shadow-sm`}>
            <Send size={16} />
          </button>
        </div>
      </Card>
      
      <div className="mt-4 flex flex-wrap gap-2">
        {['Review Mistakes', 'New Topic Quiz', 'Generate Summary'].map((tag) => (
          <button key={tag} className="px-3 py-1.5 bg-white rounded-lg text-[10px] font-bold text-slate-500 hover:text-[#0F172A] border border-slate-100 hover:border-[#A4DFCC] transition-all">
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AITutor;
