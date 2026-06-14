import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '../components/layout/StudentLayout';
import GlassCard from '../components/ui/GlassCard';
import PillButton from '../components/ui/PillButton';
import { 
  ShieldCheck, Users, Ticket as TicketIcon, Search, 
  Filter, MoreHorizontal, Trash2, ExternalLink,
  Edit3, Briefcase, Target, PlayCircle, LifeBuoy
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { fetchAllUsers, fetchApplications, fetchAdminBlogs } from '../services/api';

const AdminDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({ users: 0, pendingApps: 0, pendingBlogs: 0 });

  const token = localStorage.getItem('token');

  useEffect(() => {
    const getStats = async () => {
      try {
        const [users, apps, blogs] = await Promise.all([
          fetchAllUsers(token),
          fetchApplications({ status: 'Pending' }, token),
          fetchAdminBlogs('Pending', token)
        ]);

        setStats({
          users: users.length,
          pendingApps: apps.length,
          pendingBlogs: blogs.length
        });
      } catch (err) {
        console.error("Stats Error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    getStats();
  }, []);

  return (
    <StudentLayout>
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Admin Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-black text-text-main flex items-center gap-3">
              <ShieldCheck className="text-accent-blue" size={36} />
              Admin Overview
            </h1>
            <p className="text-text-muted font-medium">Real-time platform performance and moderation queue.</p>
          </div>
        </div>

        {/* Admin Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                <Users size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted">Registered Users</p>
                <p className="text-3xl font-black text-text-main">{isLoading ? '...' : stats.users}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Briefcase size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted">Pending Apps</p>
                <p className="text-3xl font-black text-text-main">{isLoading ? '...' : stats.pendingApps}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                <Edit3 size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted">Blog Requests</p>
                <p className="text-3xl font-black text-text-main">{isLoading ? '...' : stats.pendingBlogs}</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Quick Links / Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <GlassCard className="p-8 bg-white border-gray-100 shadow-soft">
              <h2 className="text-xl font-black text-text-main mb-6">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                 <button 
                    onClick={() => navigate('/admin/users')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <Users className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">New Teacher</span>
                 </button>
                 <button 
                    onClick={() => navigate('/admin/courses')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <PlayCircle className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Add Course</span>
                 </button>
                 <button 
                    onClick={() => navigate('/support/manage')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <LifeBuoy className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Support Center</span>
                 </button>
                 <button 
                    onClick={() => navigate('/admin/internships')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <Briefcase className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">New Intern</span>
                 </button>
              </div>
           </GlassCard>

           <GlassCard className="p-8 bg-white border-gray-100 shadow-soft flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                 <ShieldCheck size={40} />
              </div>
              <h2 className="text-2xl font-black text-text-main mb-2">System Secure</h2>
              <p className="text-text-muted text-sm font-medium max-w-xs">All platform activities are being logged. RBAC protocols are active.</p>
           </GlassCard>
        </div>

      </div>
    </StudentLayout>
  );
};

export default AdminDashboard;
