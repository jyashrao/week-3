import React, { useState, useEffect } from 'react';
import StudentLayout from '../components/layout/StudentLayout';
import GlassCard from '../components/ui/GlassCard';
import PillButton from '../components/ui/PillButton';
import { 
  Briefcase, Plus, Search, Edit, Trash2, 
  MapPin, Clock, Filter, CheckCircle, XCircle, 
  ChevronRight, User 
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { fetchInternships, fetchApplications, updateApplicationStatus } from '../services/api';

const AdminInternships = () => {
  const [internships, setInternships] = useState([]);
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('Postings'); // Postings | Applications
  const [appFilter, setAppFilter] = useState('Pending'); // Pending | Accepted | Rejected

  const token = localStorage.getItem('token');

  useEffect(() => {
    loadData();
  }, [appFilter, activeTab]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      if (activeTab === 'Postings') {
        const data = await fetchInternships();
        setInternships(data);
      } else {
        const data = await fetchApplications({ status: appFilter, type: 'Internship' }, token);
        setApplications(data);
      }
    } catch (err) {
      toast.error("Failed to load data");
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (id, newStatus) => {
    const loading = toast.loading(`Moving to ${newStatus}...`);
    try {
      await updateApplicationStatus(id, newStatus, token);
      toast.success(`Updated to ${newStatus}`, { id: loading });
      setApplications(applications.filter(a => a._id !== id));
    } catch (err) {
      toast.error("Failed to update status", { id: loading });
    }
  };

  return (
    <StudentLayout>
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-text-main flex items-center gap-3">
              <Briefcase className="text-accent-blue" size={32} />
              Internship Board
            </h1>
            <p className="text-text-muted font-medium mt-1">Manage opportunities and track applicant progress.</p>
          </div>
          <div className="flex bg-gray-100 p-1 rounded-2xl">
            <button 
              onClick={() => setActiveTab('Postings')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Postings' ? 'bg-white text-accent-blue shadow-sm' : 'text-text-muted hover:text-text-main'}`}
            >
              Postings
            </button>
            <button 
              onClick={() => setActiveTab('Applications')}
              className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Applications' ? 'bg-white text-accent-blue shadow-sm' : 'text-text-muted hover:text-text-main'}`}
            >
              Applications
            </button>
          </div>
        </div>

        {activeTab === 'Postings' ? (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
               <h2 className="text-xl font-bold text-text-main">Active Postings</h2>
               <PillButton variant="primary"><Plus size={18}/> New Internship</PillButton>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {isLoading ? [1,2].map(i => <div key={i} className="h-24 bg-gray-50 animate-pulse rounded-2xl"></div>) : 
                internships.map(job => (
                  <GlassCard key={job._id} className="p-6 bg-white border-gray-100 shadow-soft flex flex-col md:flex-row items-center justify-between group">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center text-accent-blue"><Briefcase size={24}/></div>
                      <div>
                        <h3 className="font-bold text-text-main text-lg">{job.title}</h3>
                        <p className="text-sm text-text-muted font-medium">{job.company} • {job.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                       <span className="text-xs font-black text-accent-blue bg-accent-blue/10 px-3 py-1.5 rounded-full">{job.type}</span>
                       <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button className="p-2 text-gray-400 hover:text-accent-blue transition-all"><Edit size={18}/></button>
                         <button className="p-2 text-gray-400 hover:text-red-600 transition-all"><Trash2 size={18}/></button>
                       </div>
                    </div>
                  </GlassCard>
                ))
              }
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Application Filters */}
            <div className="flex flex-wrap items-center justify-between gap-4">
               <div className="flex gap-2 bg-gray-50 p-1 rounded-xl border border-gray-100">
                 {['Pending', 'Accepted', 'Rejected'].map(status => (
                   <button 
                     key={status}
                     onClick={() => setAppFilter(status)}
                     className={`px-4 py-1.5 rounded-lg text-xs font-black transition-all ${appFilter === status ? 'bg-white text-accent-blue shadow-sm' : 'text-text-muted'}`}
                   >
                     {status}
                   </button>
                 ))}
               </div>
               <div className="text-xs font-bold text-text-muted">Total Found: {applications.length}</div>
            </div>

            {/* Application List */}
            <div className="space-y-4">
               {isLoading ? [1,2,3].map(i => <div key={i} className="h-28 bg-gray-50 animate-pulse rounded-3xl"></div>) : 
                 applications.map(app => (
                   <GlassCard key={app._id} className="p-6 bg-white border-gray-100 shadow-soft group hover:border-accent-blue/30 transition-all">
                     <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-start gap-4">
                           <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 shrink-0"><User size={24}/></div>
                           <div>
                              <h4 className="font-bold text-text-main text-lg">{app.user?.name}</h4>
                              <p className="text-sm text-text-muted font-medium mb-1">{app.user?.email} • {app.user?.contactNumber || 'No Phone'}</p>
                              <div className="flex items-center gap-2 text-[10px] font-black text-accent-blue uppercase tracking-tighter">
                                Applied for: <span className="bg-accent-blue/10 px-2 py-0.5 rounded">{app.appliedFor?.title || 'Unknown Position'}</span>
                              </div>
                           </div>
                        </div>

                        <div className="flex items-center gap-3">
                           {appFilter === 'Pending' && (
                             <>
                               <button onClick={() => handleStatusUpdate(app._id, 'Accepted')} className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-xl text-xs font-black hover:bg-green-600 transition-all"><CheckCircle size={14}/> Accept</button>
                               <button onClick={() => handleStatusUpdate(app._id, 'Rejected')} className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl text-xs font-black hover:bg-red-100 transition-all"><XCircle size={14}/> Reject</button>
                             </>
                           )}
                           {appFilter !== 'Pending' && (
                             <button onClick={() => handleStatusUpdate(app._id, 'Pending')} className="px-4 py-2 bg-gray-50 text-text-muted rounded-xl text-xs font-black hover:bg-gray-100 transition-all">Move to Pending</button>
                           )}
                           <button className="p-2 text-gray-400 hover:text-accent-blue transition-all"><ChevronRight size={20}/></button>
                        </div>
                     </div>
                   </GlassCard>
                 ))
               }
               {!isLoading && applications.length === 0 && (
                 <div className="py-20 text-center bg-gray-50 rounded-[2.5rem] border-2 border-dashed border-gray-100">
                    <p className="text-text-muted font-bold">No {appFilter.toLowerCase()} applications found.</p>
                 </div>
               )}
            </div>
          </div>
        )}

      </div>
    </StudentLayout>
  );
};

export default AdminInternships;
