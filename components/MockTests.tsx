
import React from 'react';
import { GraduationCap, Clock, ChevronRight, Play } from 'lucide-react';

const MockTests: React.FC = () => {
  const tests = [
    { title: 'Full Length SAT Practice #1', date: 'Tomorrow, 09:00 AM', duration: '3h 00m', status: 'Scheduled' },
    { title: 'Logical Reasoning Sprint', date: 'Oct 30, 02:00 PM', duration: '45m', status: 'Upcoming' },
    { title: 'Algebra Diagnostic Test', date: 'Completed Oct 24', duration: '1h 30m', status: 'Completed' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A]">Mock Exams</h1>
        <p className="text-slate-400 text-sm font-medium">Test your knowledge under real exam conditions.</p>
      </div>

      <div className="bg-[#F8FAFC] p-6 rounded-2xl hover:shadow-md transition-all duration-150">
        <h3 className="text-md font-bold text-[#0F172A] mb-6">Upcoming Schedule</h3>
        <div className="space-y-4">
          {tests.map((test, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm group cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center">
                  <GraduationCap size={18} className={test.status === 'Completed' ? 'text-slate-300' : 'text-[#A4DFCC]'} />
                </div>
                <div>
                  <p className={`text-xs font-bold ${test.status === 'Completed' ? 'text-slate-300' : 'text-[#0F172A]'}`}>{test.title}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{test.date} • {test.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-md ${
                  test.status === 'Completed' ? 'bg-slate-50 text-slate-300' : 'bg-[#A4DFCC]/10 text-[#A4DFCC]'
                }`}>
                  {test.status}
                </span>
                <ChevronRight size={16} className="text-slate-200 group-hover:text-[#A4DFCC] transition-colors" />
              </div>
            </div>
          ))}
        </div>
        <button className="w-full mt-6 py-3 bg-[#0F172A] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-[#1E293B] transition-colors shadow-sm">
          <Play size={12} fill="currentColor" /> Configure Custom Test
        </button>
      </div>
    </div>
  );
};

export default MockTests;
