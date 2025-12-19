
import React from 'react';
import { GraduationCap, ChevronRight, Play } from 'lucide-react';
import { PageHeading, Card, Button, Badge, IconBox } from './Shared';
import { UI_SYSTEM } from '../constants';

const MockTests: React.FC = () => {
  const { SPACING, RADIUS, SHADOW } = UI_SYSTEM;
  
  const tests = [
    { title: 'Full Length SAT Practice #1', date: 'Tomorrow, 09:00 AM', duration: '3h 00m', status: 'Scheduled' },
    { title: 'Logical Reasoning Sprint', date: 'Oct 30, 02:00 PM', duration: '45m', status: 'Upcoming' },
    { title: 'Algebra Diagnostic Test', date: 'Completed Oct 24', duration: '1h 30m', status: 'Completed' },
  ];

  return (
    <div className={SPACING.SECTION}>
      <PageHeading 
        title="Mock Exams" 
        subtitle="Test your knowledge under real exam conditions with timed simulations." 
      />

      <Card noHover className="flex flex-col h-full">
        <h3 className="text-md font-bold text-[#0F172A] mb-6">Upcoming Schedule</h3>
        <div className="space-y-4 flex-1">
          {tests.map((test, idx) => (
            <div 
              key={idx} 
              className={`flex items-center justify-between p-4 bg-white ${RADIUS} ${SHADOW} group cursor-pointer hover:bg-slate-50 transition-colors`}
            >
              <div className="flex items-center gap-4 min-w-0">
                <IconBox variant="slate">
                  <GraduationCap size={18} className={test.status === 'Completed' ? 'text-slate-300' : 'text-[#A4DFCC]'} />
                </IconBox>
                <div className="min-w-0">
                  <p className={`text-xs font-bold truncate ${test.status === 'Completed' ? 'text-slate-300' : 'text-[#0F172A]'}`}>
                    {test.title}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium truncate">{test.date} • {test.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Badge color={test.status === 'Completed' ? 'text-slate-300' : 'text-[#A4DFCC]'}>
                  {test.status}
                </Badge>
                <ChevronRight size={16} className="text-slate-200 group-hover:text-[#A4DFCC] transition-colors" />
              </div>
            </div>
          ))}
        </div>
        <Button className="w-full mt-8 py-3">
          <Play size={12} fill="currentColor" /> Configure Custom Test
        </Button>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="bg-[#A4DFCC]/10 border-none shadow-none">
          <h4 className="text-sm font-bold text-[#0F172A] mb-2">Performance Tip</h4>
          <p className="text-xs text-[#0F172A]/70 leading-relaxed">
            Your accuracy in logical reasoning has improved by 15%. Focus on time management for the upcoming SAT practice.
          </p>
        </Card>
        <Card className="bg-slate-900 text-white border-none shadow-none">
          <h4 className="text-sm font-bold mb-2">Proctor Mode</h4>
          <p className="text-xs text-slate-400 leading-relaxed">
            Enable proctor mode to record your session and get detailed feedback on focus levels.
          </p>
        </Card>
      </div>
    </div>
  );
};

export default MockTests;
