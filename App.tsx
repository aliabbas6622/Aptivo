
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Courses from './components/Courses';
import MockTests from './components/MockTests';
import AITutor from './components/AITutor';
import ProgressPage from './components/ProgressPage';
import Admin from './components/Admin';
import { LayoutDashboard, BookOpen, MessageSquare, GraduationCap, Award } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Auto-collapse sidebar on tablet-sized screens (md)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && window.innerWidth < 1024) {
        setIsSidebarCollapsed(true);
      } else if (window.innerWidth >= 1024) {
        setIsSidebarCollapsed(false);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard />;
      case 'courses': return <Courses />;
      case 'mock-tests': return <MockTests />;
      case 'ai-tutor': return <AITutor />;
      case 'progress': return <ProgressPage />;
      case 'admin-cms': return <Admin type="cms" />;
      case 'admin-users': return <Admin type="users" />;
      case 'admin-settings': return <Admin type="settings" />;
      default: return <Dashboard />;
    }
  };

  const MobileNavLink = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`flex flex-col items-center justify-center gap-1 flex-1 py-3 transition-all ${activeTab === id ? 'text-[#0F172A]' : 'text-slate-400'}`}
    >
      <Icon size={20} className={activeTab === id ? 'text-[#A4DFCC]' : ''} />
      <span className="text-[10px] font-bold uppercase tracking-tighter">{label}</span>
      {activeTab === id && <div className="w-1.5 h-1.5 rounded-full bg-[#A4DFCC] mt-0.5 animate-pulse"></div>}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F1F5F9] flex flex-col font-inter antialiased overflow-x-hidden">
      {/* Container for the whole application */}
      <div className="flex-1 flex flex-col p-4 md:p-8 w-full max-w-[1600px] mx-auto min-h-screen">
        <Header />
        
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 mt-6 md:mt-8 flex-1 items-stretch mb-20 md:mb-0">
          {/* Sidebar: Persistent on md+ but switches between expanded/collapsed */}
          <div className={`hidden md:block transition-all duration-500 ease-in-out shrink-0 ${isSidebarCollapsed ? 'w-20' : 'w-64'}`}>
             <Sidebar 
                activeTab={activeTab} 
                setActiveTab={setActiveTab} 
                isCollapsed={isSidebarCollapsed}
                onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
             />
          </div>

          {/* Main Content Area */}
          <main className="flex-1 bg-white rounded-3xl shadow-sm p-4 md:p-8 overflow-y-auto scroll-smooth min-w-0 transition-all duration-300">
            {renderContent()}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar: Only visible on small screens */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-slate-100 flex items-center justify-around px-2 pb-safe z-50 shadow-[0_-4px_30px_rgba(0,0,0,0.08)]">
        <MobileNavLink id="dashboard" icon={LayoutDashboard} label="Home" />
        <MobileNavLink id="courses" icon={BookOpen} label="Courses" />
        <MobileNavLink id="ai-tutor" icon={MessageSquare} label="AI" />
        <MobileNavLink id="mock-tests" icon={GraduationCap} label="Exams" />
        <MobileNavLink id="progress" icon={Award} label="Stats" />
      </nav>
    </div>
  );
};

export default App;
