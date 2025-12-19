
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { STUDY_PLAN, PERFORMANCE_DATA, UI_SYSTEM } from '../constants';
import { CheckCircle2, Circle, ChevronRight, Play, BrainCircuit, GraduationCap, BookOpen } from 'lucide-react';
import { PageHeading, Card, Button, IconBox, Badge } from './Shared';

const Dashboard: React.FC = () => {
  const { SPACING, RADIUS, SHADOW, HOVER } = UI_SYSTEM;

  return (
    <div className={SPACING.SECTION}>
      <PageHeading 
        title="Good Morning, Alex!" 
        subtitle="Ready to tackle your goals for today?" 
      />

      <div className={`grid grid-cols-1 sm:grid-cols-2 2xl:grid-cols-3 ${SPACING.GRID_GAP}`}>
        {/* Today's Study Plan */}
        <Card className={`flex flex-col h-full ${HOVER}`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-[#0F172A]">Today's Study Plan</h3>
            <Badge>3/5 Complete</Badge>
          </div>
          <ul className="space-y-3 mb-6 flex-1">
            {STUDY_PLAN.map((item) => (
              <li key={item.id} className={`flex items-start gap-4 p-4 bg-white ${RADIUS} ${SHADOW} group cursor-pointer hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100`}>
                {item.completed ? (
                  <CheckCircle2 size={20} className="text-[#A4DFCC] mt-0.5 shrink-0" />
                ) : (
                  <Circle size={20} className="text-slate-200 mt-0.5 group-hover:text-[#A4DFCC] shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className={`text-sm md:text-base font-semibold truncate ${item.completed ? 'text-slate-400' : 'text-[#0F172A]'}`}>
                    {item.label}
                  </p>
                  <p className="text-[10px] md:text-xs text-slate-400 font-bold uppercase tracking-wider">{item.time} Duration</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-auto">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Current Streak</span>
              <span className="text-sm font-bold text-[#0F172A]">7 Days 🔥</span>
            </div>
            <Button className="shrink-0 px-6">
              <Play size={14} fill="currentColor" /> Resume
            </Button>
          </div>
        </Card>

        {/* AI Quick Access */}
        <Card className={`bg-[#0F172A] flex flex-col items-center justify-center text-center text-white h-full relative overflow-hidden group ${HOVER}`}>
          <div className="absolute top-[-20%] right-[-10%] w-48 h-48 bg-[#A4DFCC]/10 rounded-full blur-3xl group-hover:bg-[#A4DFCC]/20 transition-all"></div>
          <IconBox variant="dark" className="bg-white/10 mb-6 backdrop-blur-sm w-20 h-20 rounded-3xl shrink-0 transition-transform duration-500 group-hover:scale-110">
            <BrainCircuit size={40} className="text-[#A4DFCC]" />
          </IconBox>
          <h3 className="text-xl font-bold mb-2">AI Study Buddy</h3>
          <p className="text-sm text-slate-400 mb-8 max-w-[240px] leading-relaxed">Need instant help? Ask your AI tutor for specific explanations or solutions.</p>
          <Button variant="accent" className="w-full py-4 text-base">Ask AI Tutor</Button>
        </Card>

        {/* Performance Accuracy - Fixed Recharts Container with aspect and stable parent */}
        <Card className={`h-full flex flex-col ${HOVER}`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold text-[#0F172A]">Accuracy Trends</h3>
            <select className={`bg-white border-none text-[10px] md:text-xs font-bold text-slate-500 rounded-xl px-3 py-1.5 outline-none ${SHADOW} cursor-pointer hover:bg-slate-50 transition-colors`}>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          {/* Stable container for ResponsiveContainer to avoid width/height -1 error */}
          <div className="w-full flex-1 min-h-[250px] relative">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={PERFORMANCE_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#A4DFCC" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#A4DFCC" stopOpacity={0}/>
                  </linearGradient>
                </defs>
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
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="score" stroke="#A4DFCC" strokeWidth={4} fillOpacity={1} fill="url(#colorScore)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recent Activity List */}
        <Card className={`h-full sm:col-span-2 lg:col-span-2 2xl:col-span-1 ${HOVER}`}>
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-lg font-bold text-[#0F172A]">Recent Activity</h3>
             <Badge className="cursor-pointer hover:text-[#8ED4BE] transition-colors bg-slate-50 px-3 py-1 rounded-full">History</Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-1 gap-4">
            {[
              { title: 'Mock Test #12', sub: 'Yesterday • Scored 88%', Icon: GraduationCap, color: 'bg-indigo-50 text-indigo-500' },
              { title: 'Advanced Logic', sub: '2 Days ago • Unit 4 Completed', Icon: BookOpen, color: 'bg-emerald-50 text-emerald-500' },
            ].map((activity, i) => (
              <div key={i} className={`flex items-center justify-between p-5 bg-white ${RADIUS} ${SHADOW} group cursor-pointer hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100`}>
                <div className="flex items-center gap-5 min-w-0">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-2xl shrink-0 ${activity.color} transition-transform group-hover:scale-110`}>
                    <activity.Icon size={24} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#0F172A] truncate">{activity.title}</p>
                    <p className="text-xs text-slate-400 font-medium truncate">{activity.sub}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-200 group-hover:text-[#A4DFCC] transition-colors shrink-0" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
