
import React, { useState } from 'react';
import { UI_SYSTEM, MOCK_USERS, MOCK_CMS } from '../constants';
import { PageHeading, Card, Button, IconBox, Badge, TabSwitcher } from './Shared';
import { Search, Plus, Upload, Filter, MoreHorizontal, ShieldAlert, FileText, UserMinus, Calendar, Tag } from 'lucide-react';

const Admin: React.FC<{ type: 'cms' | 'users' | 'settings' }> = ({ type }) => {
  const { SPACING, RADIUS, SHADOW } = UI_SYSTEM;
  const [activeTab, setActiveTab] = useState('Universities');

  const renderCMS = () => (
    <div className={SPACING.SECTION}>
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
        <TabSwitcher 
          tabs={['Universities', 'Chapters', 'Videos', 'PDFs']} 
          active={activeTab} 
          onChange={setActiveTab} 
        />
        <div className="flex gap-3 w-full sm:w-auto">
          <Button variant="secondary" className="flex-1 sm:flex-none py-3"><Upload size={16} /> Bulk Upload</Button>
          <Button className="flex-1 sm:flex-none py-3"><Plus size={16} /> New Item</Button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Search & Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              className="w-full bg-white border border-slate-100 rounded-2xl py-3.5 pl-12 pr-4 text-sm focus:ring-2 focus:ring-[#A4DFCC]/20 outline-none shadow-sm transition-all"
            />
          </div>
          <Button variant="secondary" className="px-6 h-[50px]"><Filter size={18} /> Filters</Button>
        </div>

        {/* Responsive Table/Card View */}
        <Card noHover className="p-0 overflow-hidden bg-transparent shadow-none md:bg-white md:shadow-sm">
          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Metadata</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resource Title</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Last Update</th>
                  <th className="p-5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="p-5 text-right"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {MOCK_CMS.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-5 text-xs font-bold text-slate-400">{item.id}</td>
                    <td className="p-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-[#0F172A]">{item.title}</span>
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tight">{item.type}</span>
                      </div>
                    </td>
                    <td className="p-5 text-xs text-slate-400 font-medium">{item.updatedAt}</td>
                    <td className="p-5">
                      <Badge color={item.status === 'Published' ? 'text-emerald-500' : 'text-amber-500'}>
                        {item.status}
                      </Badge>
                    </td>
                    <td className="p-5 text-right">
                      <button className="p-2 text-slate-300 group-hover:text-slate-600 transition-colors"><MoreHorizontal size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="md:hidden flex flex-col gap-4">
            {MOCK_CMS.map(item => (
              <div key={item.id} className={`bg-white p-5 ${RADIUS} ${SHADOW} flex flex-col gap-4 border border-slate-50`}>
                <div className="flex justify-between items-start">
                  <div className="flex flex-col gap-1">
                    <Badge color="text-slate-400" className="bg-slate-50 px-2 py-0.5 rounded-md w-fit">{item.id}</Badge>
                    <h4 className="text-base font-bold text-[#0F172A]">{item.title}</h4>
                  </div>
                  <Badge color={item.status === 'Published' ? 'text-emerald-500' : 'text-amber-500'}>{item.status}</Badge>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                      <Calendar size={12} /> {item.updatedAt}
                    </div>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase">
                      <Tag size={12} /> {item.type}
                    </div>
                  </div>
                  <Button variant="secondary" className="px-4 py-2 text-[10px]">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className={SPACING.SECTION}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        {[
          { label: 'Total Students', value: '12,482', change: '+12%', color: 'text-blue-500', bg: 'bg-blue-50' },
          { label: 'Active Today', value: '1,204', change: '+5%', color: 'text-emerald-500', bg: 'bg-emerald-50' },
          { label: 'Flags/Reports', value: '23', change: '-2%', color: 'text-rose-500', bg: 'bg-rose-50' },
        ].map((stat, i) => (
          <Card key={i} className="flex flex-col gap-2 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-16 h-16 ${stat.bg} rounded-bl-full opacity-50`}></div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold text-[#0F172A]">{stat.value}</span>
              <Badge color={stat.color} className={`${stat.bg} px-2 py-1 rounded-lg`}>{stat.change}</Badge>
            </div>
          </Card>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-bold text-[#0F172A] mt-4">User Directory</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_USERS.map(user => (
            <div key={user.id} className={`p-5 bg-white ${RADIUS} ${SHADOW} flex flex-col gap-5 hover:border-[#A4DFCC] border border-transparent transition-all cursor-pointer group`}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-100 overflow-hidden shrink-0 border-2 border-white shadow-sm">
                  <img src={`https://picsum.photos/seed/${user.id}/100/100`} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="text-base font-bold text-[#0F172A] truncate">{user.name}</p>
                  <p className="text-xs text-slate-400 font-medium truncate">{user.email}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-50">
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Role</p>
                  <p className="text-xs font-bold text-[#0F172A] capitalize flex items-center gap-1.5">
                    <ShieldAlert size={12} className="text-[#A4DFCC]" /> {user.role}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Status</p>
                  <p className="text-xs font-bold text-[#0F172A]">{user.lastActive}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="secondary" className="flex-1 text-[10px] py-2.5">
                  <FileText size={14} /> Profile
                </Button>
                <Button variant="danger" className="flex-1 text-[10px] py-2.5">
                   Suspend
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className={SPACING.SECTION}>
       <Card className="max-w-2xl mx-auto p-6 md:p-10">
          <div className="flex flex-col md:flex-row items-center gap-6 mb-10 text-center md:text-left">
            <IconBox variant="accent" className="w-20 h-20 md:w-16 md:h-16 rounded-3xl"><ShieldAlert size={32} className="text-[#A4DFCC]" /></IconBox>
            <div>
              <h3 className="text-2xl font-bold text-[#0F172A]">System Security</h3>
              <p className="text-sm text-slate-400 font-medium max-w-sm">Manage global access policies, multi-factor authentication, and role assignments.</p>
            </div>
          </div>
          
          <div className="space-y-4">
            {[
              { title: 'Two-Factor Authentication', desc: 'Require 2FA for all administrative accounts.', active: true },
              { title: 'Advanced Logging', desc: 'Track every content change and user access.', active: false },
              { title: 'Global Registration', desc: 'Allow new students to sign up via public forms.', active: true },
            ].map((setting, i) => (
              <div key={i} className="flex items-center justify-between p-5 bg-white rounded-2xl shadow-sm border border-slate-50 hover:border-slate-200 transition-all group">
                <div className="min-w-0 mr-6">
                  <p className="text-sm font-bold text-[#0F172A] mb-0.5">{setting.title}</p>
                  <p className="text-xs text-slate-400 font-medium leading-relaxed">{setting.desc}</p>
                </div>
                <div className={`w-12 h-6 rounded-full relative cursor-pointer shrink-0 transition-colors ${setting.active ? 'bg-[#A4DFCC]' : 'bg-slate-200'}`}>
                  <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${setting.active ? 'right-1' : 'left-1'}`}></div>
                </div>
              </div>
            ))}
            <div className="pt-6">
              <Button variant="primary" className="w-full py-4 text-sm">Deploy Security Updates</Button>
              <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest mt-4">Last checked: Today at 10:42 AM</p>
            </div>
          </div>
       </Card>
    </div>
  );

  return (
    <div className="h-full flex flex-col">
      <PageHeading 
        title={type === 'cms' ? 'Content Management' : type === 'users' ? 'User Administration' : 'Platform Settings'} 
        subtitle="Manage the core intelligence and users of Aptivo." 
      />
      <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar pr-1">
        {type === 'cms' && renderCMS()}
        {type === 'users' && renderUsers()}
        {type === 'settings' && renderSettings()}
      </div>
    </div>
  );
};

export default Admin;
