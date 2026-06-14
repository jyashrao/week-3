import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '../components/layout/StudentLayout';
import GlassCard from '../components/ui/GlassCard';
import PillButton from '../components/ui/PillButton';
import { 
  Users, BookOpen, Clock, Star, 
  TrendingUp, BarChart2, MessageSquare, Play, LifeBuoy
} from 'lucide-react';
import { fetchEducatorCourses, fetchEnrolledStudents } from '../services/api';
import toast, { Toaster } from 'react-hot-toast';

const EducatorDashboard = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const loadData = async () => {
      try {
        const [courseData, studentData] = await Promise.all([
          fetchEducatorCourses(token),
          fetchEnrolledStudents(token)
        ]);
        setCourses(courseData);
        setStudents(studentData);
      } catch (err) {
        toast.error("Failed to load dashboard data");
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <StudentLayout>
      <Toaster position="top-right" />
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-text-main">Educator Overview</h1>
            <p className="text-text-muted font-medium mt-1">Track your teaching impact and student engagement.</p>
          </div>
          <PillButton variant="primary">
            <Play size={18} /> Resume Last Lesson
          </PillButton>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <BookOpen size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Your Courses</p>
                <p className="text-3xl font-black text-text-main">{isLoading ? '...' : courses.length}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600">
                <Users size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Total Students</p>
                <p className="text-3xl font-black text-text-main">{isLoading ? '...' : students.length}</p>
              </div>
            </div>
          </GlassCard>
          <GlassCard className="p-6 bg-white border-gray-100 shadow-soft">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600">
                <TrendingUp size={28} />
              </div>
              <div>
                <p className="text-sm font-bold text-text-muted uppercase tracking-wider">Avg. Progress</p>
                <p className="text-3xl font-black text-text-main">68%</p>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           {/* Recent Students */}
           <GlassCard className="p-8 bg-white border-gray-100 shadow-soft flex flex-col">
              <div className="flex items-center justify-between mb-6">
                 <h2 className="text-xl font-black text-text-main">Your Students</h2>
                 <BarChart2 className="text-accent-blue" size={20}/>
              </div>
              <div className="space-y-4 flex-1">
                 {isLoading ? [1,2,3].map(i => <div key={i} className="h-16 bg-gray-50 animate-pulse rounded-2xl"></div>) : 
                   students.length > 0 ? students.slice(0, 5).map(student => (
                     <div key={student._id} className="flex items-center justify-between p-4 bg-gray-50/50 rounded-2xl border border-transparent hover:border-accent-blue/10 transition-all">
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-accent-blue/10 flex items-center justify-center text-accent-blue font-bold">
                              {student.name.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-bold text-text-main">{student.name}</p>
                              <p className="text-[10px] text-text-muted uppercase font-bold">{student.email}</p>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-xs font-black text-accent-blue">{student.relevantProgress?.[0]?.percentComplete || 0}%</p>
                           <p className="text-[9px] font-bold text-text-muted">Done</p>
                        </div>
                     </div>
                   )) : <p className="text-center text-text-muted py-10 font-bold">No students enrolled yet.</p>
                 }
              </div>
           </GlassCard>

           {/* Quick Tools */}
           <GlassCard className="p-8 bg-white border-gray-100 shadow-soft">
              <h2 className="text-xl font-black text-text-main mb-6">Quick Tools</h2>
              <div className="grid grid-cols-2 gap-4">
                 <button 
                    onClick={() => navigate('/support/manage')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <LifeBuoy className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Support Center</span>
                 </button>
                 <button 
                    onClick={() => navigate('/educator/courses')}
                    className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20"
                 >
                    <BookOpen className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Update Syllabus</span>
                 </button>
                 <button className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20">
                    <TrendingUp className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Skill Analytics</span>
                 </button>
                 <button className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-3xl hover:bg-accent-blue/5 transition-all border border-transparent hover:border-accent-blue/20">
                    <Star className="text-accent-blue mb-2" size={24}/>
                    <span className="text-xs font-bold text-text-main">Course Reviews</span>
                 </button>
              </div>
           </GlassCard>
        </div>

      </div>
    </StudentLayout>
  );
};

export default EducatorDashboard;
