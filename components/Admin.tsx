
import React, { useState } from 'react';
import { UI_SYSTEM, MOCK_USERS, MOCK_CMS } from '../constants';
import { PageHeading, Card, Button, IconBox, Badge, TabSwitcher, Input } from './Shared';
import { Search, Plus, Upload, Filter, MoreHorizontal, ShieldAlert, FileText, UserMinus } from 'lucide-react';

const Admin: React.FC<{ type: 'cms' | 'users' | 'settings' }> = ({ type }) => {
  const { SPACING, RADIUS, SHADOW } = UI_SYSTEM;
  const [activeTab, setActiveTab] = useState('Universities');

  const renderCMS = () => (
    <div className={SPACING.SECTION}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <TabSwitcher 
          tabs={['Universities', 'Chapters', 'Videos', 'PDFs']} 
          active={activeTab} 
          onChange={setActiveTab} 
        />
        <div className="flex gap-2 w-full sm:w-auto">
          <Button variant="secondary"><Upload size={14} /> Bulk CSV</Button>
          <Button><Plus size={14} /> Add Content</Button>
        </div>
      </div>

      <Card noHover className="overflow-hidden p-0">
        <div className="p-4 border-b border-slate-50 flex justify-between items-center bg-white">
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" size={14} />
            <input 
              type="text" 
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              className="w-full bg-slate-50 border-none rounded-lg py-2 pl-9 pr-4 text-xs focus:ring-1 focus:ring-[#A4DFCC] outline-none"
            />
          </div>
          <Button variant="secondary" className="px-3"><Filter size={14} /></Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID</th>
                <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</th>
                <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="p-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_CMS.map(item => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors cursor-pointer group">
                  <td className="p-4 text-xs font-bold text-slate-400">{item.id}</td>
                  <td className="p-4 text-xs font-bold text-[#0F172A]">{item.title}</td>
                  <td className="p-4 text-[10px] text-slate-400 font-medium">{item.updatedAt}</td>
                  <td className="p-4">
                    <Badge color={item.status === 'Published' ? 'text-green-500' : 'text-orange-400'}>{item.status}</Badge>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-slate-300 group-hover:text-slate-500"><MoreHorizontal size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );

  const renderUsers = () => (
    <div className={SPACING.SECTION}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { label: 'Total Students', value: '12,482', change: '+12%', color: 'text-blue-500' },
          { label: 'Active Today', value: '1,204', change: '+5%', color: 'text-green-500' },
          { label: 'Flags/Reports', value: '23', change: '-2%', color: 'text-red-500' },
        ].map((stat, i) => (
          <Card key={i} className="flex flex-col gap-1">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-end justify-between">
              <span className="text-2xl font-bold text-[#0F172A]">{stat.value}</span>
              <span className={`text-[10px] font-bold ${stat.color}`}>{stat.change}</span>
            </div>
          </Card>
        ))}
      </div>

      <Card noHover className="p-0 overflow-hidden">
        <div className="p-4 bg-white border-b border-slate-50 font-bold text-sm text-[#0F172A]">User Management</div>
        <div className="divide-y divide-slate-50">
          {MOCK_USERS.map(user => (
            <div key={user.id} className="p-4 flex items-center justify-between hover:bg-slate-50/50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 overflow-hidden">
                  <img src={`https://picsum.photos/seed/${user.id}/40/40`} alt={user.name} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">{user.name}</p>
                  <p className="text-[10px] text-slate-400">{user.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="hidden sm:block text-right">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Role</p>
                  <p className="text-[10px] font-bold text-[#0F172A] capitalize">{user.role}</p>
                </div>
                <div className="flex gap-2">
                  <Button variant="secondary" className="p-2"><FileText size={14} /></Button>
                  <Button variant="danger" className="p-2"><UserMinus size={14} /></Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );

  const renderSettings = () => (
    <div className={SPACING.SECTION}>
       <Card className="max-w-2xl">
          <div className="flex items-center gap-4 mb-8">
            <IconBox variant="accent"><ShieldAlert size={20} className="text-[#A4DFCC]" /></IconBox>
            <div>
              <h3 className="text-md font-bold text-[#0F172A]">System Security</h3>
              <p className="text-xs text-slate-400 font-medium">Manage global access and roles.</p>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-50">
              <div>
                <p className="text-xs font-bold text-[#0F172A]">Two-Factor Authentication</p>
                <p className="text-[10px] text-slate-400">Enforce 2FA for all admin roles.</p>
              </div>
              <div className="w-10 h-6 bg-[#A4DFCC] rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
            <Button variant="primary" className="w-full">Save Global Settings</Button>
          </div>
       </Card>
    </div>
  );

  return (
    <div>
      <PageHeading 
        title={type === 'cms' ? 'Content Management' : type === 'users' ? 'User Administration' : 'Platform Settings'} 
        subtitle="Manage the core intelligence and users of Aptivo." 
      />
      {type === 'cms' && renderCMS()}
      {type === 'users' && renderUsers()}
      {type === 'settings' && renderSettings()}
    </div>
  );
};

export default Admin;
