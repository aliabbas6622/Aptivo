
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PERFORMANCE_DATA } from '../constants';
import { Award, Target, Clock } from 'lucide-react';

const ProgressPage: React.FC = () => {
  const stats = [
    { label: 'Avg Accuracy', value: '78%', icon: <Target size={18} /> },
    { label: 'Tests Done', value: '24', icon: <Award size={18} /> },
    { label: 'Time Spent', value: '150h', icon: <Clock size={18} /> },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-xl font-bold text-[#0F172A]">Performance Overview</h1>
        <p className="text-slate-400 text-sm font-medium">Deep dive into your progress and growth metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-[#F8FAFC] p-6 rounded-2xl flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm">
              <span className="text-[#A4DFCC]">{stat.icon}</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <p className="text-lg font-bold text-[#0F172A]">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#F8FAFC] p-6 rounded-2xl hover:shadow-md transition-all duration-150">
        <h3 className="text-md font-bold text-[#0F172A] mb-6">Skill Mastery Timeline</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={PERFORMANCE_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#94A3B8', fontWeight: 'bold' }} 
                dy={10}
              />
              <YAxis hide domain={[0, 100]} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                labelStyle={{ display: 'none' }}
              />
              <Area type="monotone" dataKey="score" stroke="#A4DFCC" strokeWidth={3} fill="#A4DFCC" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
