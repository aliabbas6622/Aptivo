
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PERFORMANCE_DATA, UI_SYSTEM } from '../constants';
import { Award, Target, Clock, TrendingUp } from 'lucide-react';
import { PageHeading, Card, Badge, IconBox } from './Shared';

const ProgressPage: React.FC = () => {
  const { SPACING, HOVER } = UI_SYSTEM;
  
  const stats = [
    { label: 'Avg Accuracy', value: '78%', icon: <Target size={18} />, change: '+5%' },
    { label: 'Tests Done', value: '24', icon: <Award size={18} />, change: '2 today' },
    { label: 'Time Spent', value: '150h', icon: <Clock size={18} />, change: '+12h wk' },
  ];

  return (
    <div className={SPACING.SECTION}>
      <PageHeading 
        title="Performance Overview" 
        subtitle="Deep dive into your progress, growth metrics, and predictive insights." 
      />

      {/* Stats - Responsive orientation */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
        {stats.map((stat, idx) => (
          <Card key={idx} className={`flex items-center gap-4 ${HOVER}`}>
            <IconBox variant="white" className="transition-transform duration-300 group-hover:scale-110">
              <span className="text-[#A4DFCC]">{stat.icon}</span>
            </IconBox>
            <div className="flex-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">{stat.label}</p>
              <div className="flex items-center justify-between">
                <p className="text-xl font-bold text-[#0F172A]">{stat.value}</p>
                <Badge color="text-green-500" className="text-[9px] bg-green-50 px-1.5 py-0.5 rounded-md">
                   {stat.change}
                </Badge>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Mastery Timeline - Fixed Recharts Container */}
      <Card noHover className={`h-[400px] md:h-[450px] flex flex-col ${HOVER}`}>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h3 className="text-md md:text-lg font-bold text-[#0F172A] flex items-center gap-2">
              Skill Mastery Timeline <TrendingUp size={16} className="text-[#A4DFCC]" />
            </h3>
            <p className="text-[10px] md:text-xs text-slate-400 font-medium">Tracking your performance across 7 disciplines.</p>
          </div>
          <Badge className="bg-slate-100 px-3 py-1 rounded-lg text-slate-500">
            Last 30 Days
          </Badge>
        </div>
        <div className="w-full flex-1 min-h-0 relative">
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
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                labelStyle={{ fontWeight: 'bold', color: '#0F172A' }}
              />
              <Area type="monotone" dataKey="score" stroke="#A4DFCC" strokeWidth={3} fill="#A4DFCC" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        <Card className={HOVER}>
          <h4 className="text-sm font-bold text-[#0F172A] mb-4">Focus Areas</h4>
          <div className="space-y-4">
            {[
              { label: 'Inorganic Chemistry', progress: 40, color: 'bg-orange-400' },
              { label: 'Vector Algebra', progress: 65, color: 'bg-[#A4DFCC]' },
              { label: 'Logic Puzzles', progress: 85, color: 'bg-indigo-400' }
            ].map(topic => (
              <div key={topic.label} className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-600 truncate flex-1">{topic.label}</span>
                <div className="w-24 sm:w-32 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${topic.color} transition-all duration-700`} style={{ width: `${topic.progress}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className={HOVER}>
          <h4 className="text-sm font-bold text-[#0F172A] mb-4">Recent Milestones</h4>
          <div className="space-y-4">
             <div className="flex items-center gap-3 text-xs group/item">
                <div className="w-2.5 h-2.5 rounded-full bg-[#A4DFCC] shrink-0 group-hover/item:scale-125 transition-transform"></div>
                <span className="text-slate-600">Reached <strong className="text-[#0F172A]">Silver Tier</strong> in logical reasoning</span>
             </div>
             <div className="flex items-center gap-3 text-xs group/item">
                <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 shrink-0 group-hover/item:scale-125 transition-transform"></div>
                <span className="text-slate-600">Completed <strong className="text-[#0F172A]">100 practice MCQs</strong> this week</span>
             </div>
             <div className="flex items-center gap-3 text-xs group/item">
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400 shrink-0 group-hover/item:scale-125 transition-transform"></div>
                <span className="text-slate-600">Locked in a <strong className="text-[#0F172A]">7-day study streak</strong></span>
             </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProgressPage;
