
import React from 'react';
import { BookOpen, ChevronRight, User } from 'lucide-react';
import { UI_SYSTEM } from '../constants';
import { PageHeading, Card, Button, IconBox, Badge } from './Shared';

const Courses: React.FC = () => {
  const { SPACING } = UI_SYSTEM;
  
  const courses = [
    { title: 'Advanced Algebra', modules: 12, instructor: 'Dr. Sarah Smith', progress: 75 },
    { title: 'Logical Reasoning', modules: 8, instructor: 'Prof. James Lee', progress: 40 },
    { title: 'Verbal Ability', modules: 10, instructor: 'Ms. Emily Blunt', progress: 90 },
    { title: 'Physics Fundamentals', modules: 15, instructor: 'Dr. Alan Grant', progress: 20 },
  ];

  return (
    <div className={SPACING.SECTION}>
      <PageHeading 
        title="My Courses" 
        subtitle="Continue your learning path across all subjects." 
      />

      <div className={`grid grid-cols-1 lg:grid-cols-2 ${SPACING.GRID_GAP}`}>
        {courses.map((course, idx) => (
          <Card key={idx}>
            <div className="flex justify-between items-start mb-6">
              <IconBox>
                <BookOpen size={18} className="text-[#A4DFCC]" />
              </IconBox>
              <Badge>{course.progress}% Complete</Badge>
            </div>
            
            <h3 className="text-md font-bold text-[#0F172A] mb-1">{course.title}</h3>
            <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-6">
              <User size={12} /> {course.instructor} • {course.modules} Modules
            </div>

            <div className="w-full h-1.5 bg-white rounded-full overflow-hidden mb-6">
              <div className="h-full bg-[#A4DFCC] transition-all" style={{ width: `${course.progress}%` }} />
            </div>

            <Button variant="secondary" className="w-full">
              Resume Module <ChevronRight size={14} />
            </Button>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Courses;
