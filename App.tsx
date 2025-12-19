
import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Courses from './components/Courses';
import MockTests from './components/MockTests';
import AITutor from './components/AITutor';
import ProgressPage from './components/ProgressPage';
import Admin from './components/Admin';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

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

  return (
    <div className="min-h-screen bg-[#F1F5F9] p-8 flex flex-col items-center">
      <div className="w-full max-w-6xl space-y-8">
        <Header />
        <div className="flex flex-col md:flex-row gap-8 w-full items-start">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
          <main className="flex-1 bg-white rounded-2xl shadow-sm p-8 min-h-[600px]">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
};

export default App;
