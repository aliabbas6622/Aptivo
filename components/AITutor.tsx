
import React from 'react';
import { BrainCircuit, Send, Sparkles } from 'lucide-react';

const AITutor: React.FC = () => {
  return (
    <div className="space-y-8 h-full flex flex-col">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A] flex items-center gap-2">
          AI Smart Tutor <Sparkles size={16} className="text-[#A4DFCC]" />
        </h1>
        <p className="text-slate-400 text-sm font-medium">Instant explanations for any subject topic.</p>
      </div>

      <div className="flex-1 bg-[#F8FAFC] p-6 rounded-2xl relative overflow-hidden flex flex-col">
        <div className="flex-1 space-y-6 overflow-y-auto mb-6 pr-2">
          <div className="flex gap-4 max-w-[80%]">
            <div className="w-8 h-8 bg-[#0F172A] rounded-lg flex items-center justify-center shrink-0">
              <BrainCircuit size={16} className="text-[#A4DFCC]" />
            </div>
            <div className="bg-white p-4 rounded-xl rounded-tl-none shadow-sm text-sm text-[#0F172A]">
              Hello Alex! I'm ready to help. Would you like to review a specific question or start a topic quiz?
            </div>
          </div>

          <div className="flex gap-4 max-w-[80%] ml-auto flex-row-reverse">
            <div className="w-8 h-8 bg-[#A4DFCC] rounded-lg shrink-0" />
            <div className="bg-[#0F172A] p-4 rounded-xl rounded-tr-none shadow-sm text-sm text-white">
              Can you explain the Tollen's test for aldehydes?
            </div>
          </div>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Type your question..." 
            className="w-full bg-white border-none rounded-xl py-3 pl-4 pr-12 text-sm shadow-sm focus:ring-2 focus:ring-[#A4DFCC]/20 outline-none"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-[#0F172A] text-white rounded-lg hover:bg-[#1E293B] transition-colors">
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
