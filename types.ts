
import React from 'react';

export interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface StudyItem {
  id: number;
  label: string;
  completed: boolean;
  time: string;
}

export interface PerformanceData {
  name: string;
  score: number;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'admin';
  progress: number;
  lastActive: string;
}

export interface CMSContent {
  id: string;
  title: string;
  type: 'University' | 'Chapter' | 'Video' | 'PDF';
  updatedAt: string;
  status: 'Published' | 'Draft';
}
