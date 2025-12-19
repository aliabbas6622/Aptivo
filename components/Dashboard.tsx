
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { STUDY_PLAN, PERFORMANCE_DATA, UI_SYSTEM } from '../constants';
import { CheckCircle2, Circle, ChevronRight, Play, BrainCircuit, GraduationCap, BookOpen } from 'lucide-react';
import { PageHeading, Card, Button, IconBox, Badge } from './Shared';

const Dashboard: React.FC = () => {
  const { SPACING, RADIUS, SHADOW } = UI_SYSTEM;

  return (
    <div className={SPACING.SECTION}>
      <PageHeading 
        title="Good Morning, Alex!" 
        subtitle="Ready to tackle your goals for today?" 
      />

      <div className={`grid grid-cols-1 lg:grid-cols-2 ${SPACING.GRID_GAP}`}>
        {/* Today's Study Plan */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-md font-bold text-[#0F172A]">Today's Study Plan</h3>
            <Badge>3/5 Complete</Badge>
          </div>
          <ul className="space-y-4 mb-6">
            {STUDY_PLAN.map((item) => (
              <li key={item.id} className={`flex items-start gap-3 p-3 bg-white ${RADIUS} ${SHADOW} group cursor-pointer hover:bg-slate-50 transition-colors`}>
                {item.completed ? (
                  <CheckCircle2 size={18} className="text-[#A4DFCC] mt-0.5" />
                ) : (
                  <Circle size={18} className="text-slate-200 mt-0.5 group-hover:text-[#A4DFCC]" />
                )}
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${item.completed ? 'text-slate-400' : 'text-[#0F172A]'}`}>
                    {item.label}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold">{item.time} Duration</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <Badge color="text-slate-400">Streak: <span className="text-[#0F172A]">7 Days 🔥</span></Badge>
            <Button>
              <Play size={12} fill="currentColor" /> Resume Study
            </Button>
          </div>
        </Card>

        {/* AI Quick Access */}
        <Card className="bg-[#0F172A] flex flex-col items-center justify-center text-center text-white">
          <IconBox variant="dark" className="bg-white/10 mb-4 backdrop-blur-sm w-16 h-16 rounded-2xl">
            <BrainCircuit size={32} className="text-[#A4DFCC]" />
          </IconBox>
          <h3 className="text-md font-bold mb-1">AI Study Buddy</h3>
          <p className="text-xs text-slate-400 mb-6 max-w-[200px]">Get instant help with any complex entrance question.</p>
          <Button variant="accent" className="w-full">Ask AI Tutor</Button>
        </Card>

        {/* Performance Accuracy */}
        <Card>
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-md font-bold text-[#0F172A]">Performance Accuracy</h3>
            <select className={`bg-white border-none text-[10px] font-bold text-slate-500 rounded-lg px-2 py-1 outline-none ${SHADOW}`}>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="w-full h-48">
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
        </Card>

        {/* Recent Activity */}
        <Card>
          <div className="flex justify-between items-center mb-6">
             <h3 className="text-md font-bold text-[#0F172A]">Recent Activity</h3>
             <Badge className="cursor-pointer hover:text-[#8ED4BE] transition-colors">History</Badge>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Mock Test #12', sub: 'Yesterday • Scored 88%', Icon: GraduationCap },
              { title: 'Advanced Logic', sub: '2 Days ago • Unit 4 Completed', Icon: BookOpen },
            ].map((activity, i) => (
              <div key={i} className={`flex items-center justify-between p-4 bg-white ${RADIUS} ${SHADOW} group cursor-pointer hover:bg-slate-50 transition-colors`}>
                <div className="flex items-center gap-4">
                  <IconBox variant="slate">
                    <activity.Icon size={18} className="text-[#A4DFCC]" />
                  </IconBox>
                  <div>
                    <p className="text-xs font-bold text-[#0F172A]">{activity.title}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{activity.sub}</p>
                  </div>
                </div>
                <ChevronRight size={16} className="text-slate-200 group-hover:text-[#A4DFCC] transition-colors" />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
