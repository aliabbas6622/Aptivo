
import React from 'react';
import { LayoutDashboard, BookOpen, GraduationCap, MessageSquare, Award, ShieldCheck, Settings, Users, Database } from 'lucide-react';
import { NavItem, StudyItem, PerformanceData, UserAccount, CMSContent } from './types';

export const UI_SYSTEM = {
  SPACING: {
    PAGE: 'p-4 md:p-8',
    GRID_GAP: 'gap-4 md:gap-8',
    SECTION: 'space-y-6 md:space-y-8',
    CARD_PAD: 'p-5 md:p-6',
    ITEM_GAP: 'gap-4',
  },
  COLORS: {
    ACCENT: '#A4DFCC',
    BG_PAGE: '#F1F5F9',
    BG_SURFACE: '#FFFFFF',
    BG_CARD: '#F8FAFC',
    TEXT_PRIMARY: '#0F172A',
    TEXT_MUTED: '#64748B',
  },
  RADIUS: 'rounded-2xl md:rounded-3xl',
  SHADOW: 'shadow-sm',
  // Enhanced hover for a more premium feel: slight lift + soft shadow increase
  HOVER: 'hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-out',
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'courses', label: 'Courses', icon: <BookOpen size={20} /> },
  { id: 'mock-tests', label: 'Mock Tests', icon: <GraduationCap size={20} /> },
  { id: 'ai-tutor', label: 'AI Tutor', icon: <MessageSquare size={20} /> },
  { id: 'progress', label: 'Progress', icon: <Award size={20} /> },
];

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: 'admin-cms', label: 'Content CMS', icon: <Database size={20} /> },
  { id: 'admin-users', label: 'Users', icon: <Users size={20} /> },
  { id: 'admin-settings', label: 'Settings', icon: <Settings size={20} /> },
];

export const STUDY_PLAN: StudyItem[] = [
  { id: 1, label: 'Complete Module 2: Advanced Algebra', completed: true, time: '45 min' },
  { id: 2, label: 'Practice 20 Critical Reasoning Questions', completed: true, time: '30 min' },
  { id: 3, label: 'Review Weak Concepts: Organic Chemistry', completed: false, time: '20 min' },
];

export const PERFORMANCE_DATA: PerformanceData[] = [
  { name: 'Mon', score: 30 },
  { name: 'Tue', score: 45 },
  { name: 'Wed', score: 35 },
  { name: 'Thu', score: 60 },
  { name: 'Fri', score: 50 },
  { name: 'Sat', score: 75 },
  { name: 'Sun', score: 65 },
];

export const MOCK_USERS: UserAccount[] = [
  { id: '1', name: 'Alex Chen', email: 'alex@example.com', role: 'student', progress: 75, lastActive: '2 mins ago' },
  { id: '2', name: 'Sarah Miller', email: 'sarah@example.com', role: 'tutor', progress: 100, lastActive: '1 hour ago' },
  { id: '3', name: 'James Wilson', email: 'james@example.com', role: 'admin', progress: 0, lastActive: 'Active now' },
];

export const MOCK_CMS: CMSContent[] = [
  { id: 'C1', title: 'Stanford Entrance Physics', type: 'University', updatedAt: '2023-10-24', status: 'Published' },
  { id: 'C2', title: 'Quantum Mechanics Intro', type: 'Video', updatedAt: '2023-10-25', status: 'Published' },
  { id: 'C3', title: 'Calculus Advanced MCQs', type: 'Chapter', updatedAt: '2023-10-26', status: 'Draft' },
];
