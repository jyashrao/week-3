import React, { useRef, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentLayout from '../components/layout/StudentLayout';
import GlassCard from '../components/ui/GlassCard';
import PillButton from '../components/ui/PillButton';
import { 
  Play, ChevronLeft, ChevronRight, Clock, Star, 
  Briefcase, Award, Check, X, FileText 
} from 'lucide-react';
import Skeleton, { CourseCardSkeleton } from '../components/ui/Skeleton';
import toast, { Toaster } from 'react-hot-toast';
import { fetchCourses, fetchInternships, fetchMyOffers, fetchMyCertificates, fetchUserProfile } from '../services/api';
import LearningRoadmap from '../components/sections/LearningRoadmap';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [courses, setCourses] = useState([
    { _id: '1', title: 'Data Structures & Algorithms', instructor: 'Rahul M.', duration: '40 Hrs', rating: 4.8, tag: 'Bestseller', category: 'DSA', image: '/thumbnail/DSA.png' },
    { _id: '2', title: 'Full Stack MERN Bootcamp', instructor: 'Priya K.', duration: '60 Hrs', rating: 4.9, tag: 'New', category: 'Web Development', image: '/thumbnail/Full_Stack.png' },
    { _id: '3', title: 'Operating Systems Mastery', instructor: 'Amit S.', duration: '25 Hrs', rating: 4.7, tag: null, category: 'Core Engineering', image: '/thumbnail/OS_Mastery.png' },
    { _id: '4', title: 'Gen AI with JS', instructor: 'Jeet B.', duration: '30 Hrs', rating: 4.8, tag: 'Bestseller', category: 'AI', image: '/thumbnail/GenAI_JS.png' },
    { _id: '5', title: 'MLOps Engineering', instructor: 'Rahul M.', duration: '40 Hrs', rating: 4.7, tag: null, category: 'AI', image: '/thumbnail/MLOps.png' },
    { _id: '6', title: 'System Design', instructor: 'Amit S.', duration: '35 Hrs', rating: 4.9, tag: 'New', category: 'Core Engineering', image: '/thumbnail/System_Design.png' }
  ]);
  const [internships, setInternships] = useState([
    { _id: '1', title: 'Frontend Developer Intern', company: 'Enginow Tech', location: 'Remote', stipend: '₹10k - 15k / mo', type: 'Pre-Placement Offer', category: 'Web Development' },
    { _id: '2', title: 'AI & Data Science Intern', company: 'NextGen Solutions', location: 'Hybrid', stipend: '₹12k / mo', type: '2 Months', category: 'AI' },
    { _id: '3', title: 'Backend Engineering Intern', company: 'CloudScale', location: 'Remote', stipend: '₹15k / mo', type: '3 Months', category: 'Web Development' }
  ]);
  const [offers, setOffers] = useState([
    { _id: 'o1', role: 'Frontend Developer', company: 'Enginow Tech', stipend: '₹15k', duration: '6 Months', status: 'Sent' },
    { _id: 'o2', role: 'Backend Developer', company: 'CloudScale', stipend: '₹18k', duration: '3 Months', status: 'Accepted' }
  ]);
  const [certificates, setCertificates] = useState([
    { _id: 'c1', certificateId: 'CERT-EN-123456-789', course: { title: 'Data Structures & Algorithms' } },
    { _id: 'c2', certificateId: 'CERT-EN-987654-321', course: { title: 'Full Stack MERN Bootcamp' } }
  ]);
  const [activeProgress, setActiveProgress] = useState({
    course: { title: 'Data Structures & Algorithms', category: 'DSA', instructor: 'Rahul M.' },
    percentComplete: 45
  });

  useEffect(() => {
    // Role-based redirection
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
    if (userInfo.role === 'Admin') {
      navigate('/admin/dashboard', { replace: true });
      return;
    }
    if (userInfo.role === 'Educator') {
      navigate('/educator/dashboard', { replace: true });
      return;
    }

    const fetchData = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        toast.error("Not authenticated. Please login.");
        setIsLoading(false);
        return;
      }

      try {
        const [coursesData, internshipsData, offersData, certsData, userData] = await Promise.all([
          fetchCourses(),
          fetchInternships(),
          fetchMyOffers(token),
          fetchMyCertificates(token),
          fetchUserProfile(token)
        ]);
        
        setCourses(coursesData);
        setInternships(internshipsData);
        setOffers(offersData);
        setCertificates(certsData);
        
        // Pick the most recently accessed course as the "Continue Learning" banner
        if (userData.progress && userData.progress.length > 0) {
          const sorted = [...userData.progress].sort((a, b) => new Date(b.lastAccessed) - new Date(a.lastAccessed));
          setActiveProgress(sorted[0]);
        }
        
        setIsLoading(false);
      } catch (error) {
        console.error("Dashboard Load Error:", error);
        toast.error("Failed to load dashboard data");
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleOfferAction = async (id, action) => {
    const token = localStorage.getItem('token');
    const loading = toast.loading(`Updating offer status...`);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000/api'}/offers/${id}/status`, {
        method: 'PUT',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify({ status: action })
      });
      if (!response.ok) throw new Error("Update failed");
      
      toast.success(`Offer ${action} successfully!`, { id: loading });
      setOffers(offers.map(o => o._id === id ? { ...o, status: action } : o));
    } catch (err) {
      toast.error("Failed to update offer", { id: loading });
    }
  };

  const coursesRef = useRef(null);
  const scrollLeft = (ref) => ref.current.scrollBy({ left: -400, behavior: 'smooth' });
  const scrollRight = (ref) => ref.current.scrollBy({ left: 400, behavior: 'smooth' });

  return (
    <StudentLayout>
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto space-y-8 md:space-y-12 pb-12 px-2 sm:px-4 md:px-0">
        
        {/* ==========================================
            0. LEARNING ROADMAP (Quick View)
            ========================================== */}
        <div className="w-full overflow-hidden rounded-3xl">
           <LearningRoadmap isDashboard={true} />
        </div>

        {/* ==========================================
            1. CONTINUE LEARNING BANNER
            ========================================== */}
        <section>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-text-main">Continue Learning</h2>
            <span className="bg-green-500 text-white text-[10px] font-black px-2 py-1 rounded-full animate-pulse">LIVE v2.0</span>
          </div>
          {isLoading ? (
            <GlassCard className="w-full p-4 md:p-6 flex flex-col md:flex-row gap-8 items-center bg-white border border-gray-100 shadow-sm">
              <Skeleton variant="rect" className="w-full md:w-80 aspect-video rounded-xl bg-gray-50" />
              <div className="flex-1 w-full space-y-4">
                <Skeleton variant="text" className="w-1/4 bg-gray-50" />
                <Skeleton variant="text" className="w-1/2 h-8 bg-gray-50" />
              </div>
            </GlassCard>
          ) : (
            activeProgress && activeProgress.course ? (
              <GlassCard className="w-full p-0 overflow-hidden bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex flex-col md:flex-row items-stretch">
                  <div className="w-full md:w-64 lg:w-80 aspect-video md:aspect-auto bg-gradient-to-br from-indigo-500 to-purple-600 relative overflow-hidden shrink-0 flex items-center justify-center group cursor-pointer">
                    <span className="text-white font-extrabold text-2xl md:text-3xl">{activeProgress.course.category?.split(' ')[0] || 'Learn'}</span>
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <div className="w-12 h-12 md:w-14 md:h-14 bg-white/30 backdrop-blur-md rounded-full flex items-center justify-center pl-1">
                        <Play className="text-white" fill="white" size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 p-5 md:p-6 flex flex-col justify-center">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                      <div className="flex-1">
                        <p className="text-accent-blue font-bold text-xs md:text-sm mb-1">Batch 1 • {activeProgress.course.category}</p>
                        <h3 className="text-lg md:text-2xl lg:text-3xl font-extrabold text-text-main mb-2 line-clamp-2">{activeProgress.course.title}</h3>
                        <p className="text-text-muted font-medium text-xs md:text-base">Instructor: {activeProgress.course.instructor}</p>
                      </div>
                      
                      <div className="flex items-center gap-4 md:gap-6 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-t-0 pt-4 sm:pt-0">
                        <div className="relative w-12 h-12 md:w-20 md:h-20 shrink-0 flex items-center justify-center">
                          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 80 80">
                            <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-gray-50" />
                            <circle cx="40" cy="40" r="34" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={213.6} strokeDashoffset={213.6 - (213.6 * activeProgress.percentComplete) / 100} strokeLinecap="round" className="text-accent-blue transition-all duration-1000 ease-out" />
                          </svg>
                          <span className="absolute text-[10px] md:text-base font-black text-text-main">{activeProgress.percentComplete}%</span>
                        </div>
                        <PillButton variant="primary" className="whitespace-nowrap px-5 py-2.5 md:px-6 md:py-3 text-xs md:text-base">Resume</PillButton>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ) : (
              <GlassCard className="w-full p-12 text-center bg-gray-50 border border-dashed border-gray-200">
                <p className="text-text-muted font-bold">You haven't started any courses yet. Start your journey below!</p>
              </GlassCard>
            )
          )}
        </section>

        {/* ==========================================
            2. MY OFFERS & CERTIFICATES
            ========================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-text-main mb-4 md:mb-6 flex items-center gap-3">
              <Briefcase className="text-accent-blue" size={20} /> My Offers
            </h2>
            <div className="space-y-4">
              {isLoading ? [1, 2].map(i => <div key={i} className="h-32 bg-gray-50 rounded-2xl animate-pulse"></div>) 
              : offers.length > 0 ? offers.map(offer => (
                <GlassCard key={offer._id} className="bg-white border border-gray-100">
                  <div className="flex justify-between items-start mb-4 gap-2">
                    <div className="flex-1">
                      <h3 className="font-bold text-sm md:text-lg text-text-main line-clamp-1">{offer.role}</h3>
                      <p className="text-[10px] md:text-sm text-text-muted">{offer.company} • {offer.stipend}</p>
                    </div>
                    <span className={`text-[9px] md:text-[10px] font-black px-2 py-1 rounded-full shrink-0 ${offer.status === 'Accepted' ? 'bg-green-500/20 text-green-400' : offer.status === 'Rejected' ? 'bg-red-500/20 text-red-400' : 'bg-accent-blue/20 text-accent-blue'}`}>
                      {offer.status}
                    </span>
                  </div>
                  {offer.status === 'Sent' && (
                    <div className="flex gap-2">
                      <button onClick={() => handleOfferAction(offer._id, 'Accepted')} className="flex-1 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl text-[10px] md:text-sm font-bold transition-all">Accept</button>
                      <button onClick={() => handleOfferAction(offer._id, 'Rejected')} className="flex-1 py-2 bg-gray-50 text-text-main border border-gray-100 hover:bg-gray-100 rounded-xl text-[10px] md:text-sm font-bold transition-all">Reject</button>
                    </div>
                  )}
                </GlassCard>
              )) : <p className="text-text-muted italic text-sm">No active offers.</p>}
            </div>
          </section>

          <section>
            <h2 className="text-xl md:text-2xl font-bold text-text-main mb-4 md:mb-6 flex items-center gap-3">
              <Award className="text-accent-blue" size={20} /> Certificates
            </h2>
            <div className="space-y-4">
              {isLoading ? [1].map(i => <div key={i} className="h-32 bg-gray-50 rounded-2xl animate-pulse"></div>)
              : certificates.length > 0 ? certificates.map(cert => (
                <GlassCard key={cert._id} className="bg-white border border-gray-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-accent-blue/10 rounded-xl flex items-center justify-center text-accent-blue shrink-0"><FileText size={18} /></div>
                    <div className="overflow-hidden">
                      <h3 className="font-bold text-sm md:text-base text-text-main truncate">{cert.course?.title || 'Course'}</h3>
                      <p className="text-[9px] md:text-xs text-text-muted truncate">ID: {cert.certificateId}</p>
                    </div>
                  </div>
                  <ChevronRight className="text-text-muted shrink-0" size={18} />
                </GlassCard>
              )) : <p className="text-text-muted italic text-sm">No certificates earned yet.</p>}
            </div>
          </section>
        </div>

        {/* ==========================================
            3. EXPLORE COURSES
            ========================================== */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl md:text-2xl font-bold text-text-main">Explore Courses</h2>
            <div className="hidden sm:flex gap-2">
              <button onClick={() => scrollLeft(coursesRef)} className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"><ChevronLeft size={20} className="text-text-main" /></button>
              <button onClick={() => scrollRight(coursesRef)} className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm"><ChevronRight size={20} className="text-text-main" /></button>
            </div>
          </div>

          <div ref={coursesRef} className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 -mx-2 px-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {isLoading ? [1, 2, 3, 4].map((i) => <CourseCardSkeleton key={i} />) : courses.map((item) => (
              <GlassCard key={item._id} className="w-[240px] md:w-[300px] shrink-0 snap-start bg-white border border-gray-100 hover:border-accent-blue/30 transition-all hover:-translate-y-1">
                <div className="w-full aspect-video bg-gradient-to-br from-accent-blue/10 to-gray-50 rounded-lg mb-4 flex items-center justify-center text-xl font-bold text-accent-blue/5 shrink-0 overflow-hidden relative">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    item.title.split(' ')[0]
                  )}
                  {item.tag && <span className="absolute top-2 left-2 bg-accent-blue/80 backdrop-blur-sm px-2 py-0.5 rounded-full text-[10px] font-bold text-white">{item.tag}</span>}
                </div>
                <h3 className="font-bold text-sm md:text-lg mb-1 line-clamp-1 text-text-main">{item.title}</h3>
                <p className="text-[10px] md:text-sm text-text-muted mb-4">{item.instructor}</p>
                <div className="flex items-center justify-between text-[10px] md:text-xs font-bold text-text-muted pt-4 border-t border-gray-50">
                  <span className="flex items-center gap-1"><Clock size={12}/> {item.duration}</span>
                  <span className="flex items-center gap-1 text-yellow-500"><Star size={12} fill="currentColor"/> {item.rating}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* ==========================================
            4. TRAINING & INTERNSHIP PROGRAMS
            ========================================== */}
        <section className="px-2 sm:px-0">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-text-main mb-1">Training & Internships</h2>
              <p className="text-text-muted text-xs md:text-sm font-medium">Apply for real-world project experience.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {isLoading ? [1, 2, 3].map((i) => <div key={i} className="aspect-[4/5] bg-gray-50 rounded-3xl animate-pulse"></div>) : internships.map((item) => (
              <GlassCard key={item._id} className="bg-white p-5 md:p-6 border border-gray-100 hover:border-accent-blue/30 transition-all hover:-translate-y-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-accent-blue/10 rounded-lg flex items-center justify-center text-accent-blue font-bold text-sm md:text-base">
                    {item.title?.charAt(0) || 'E'}.
                  </div>
                  <span className="bg-green-500/20 text-green-400 text-[10px] md:text-xs font-bold px-2 py-1 rounded-md">Open Now</span>
                </div>
                <h3 className="font-bold text-base md:text-lg mb-1 text-text-main line-clamp-1">{item.title}</h3>
                <p className="text-xs md:text-sm text-text-muted mb-6">{item.company} • {item.location}</p>
                <div className="flex gap-2 mt-auto">
                  <PillButton variant="outline" className="w-full text-[10px] md:text-xs py-2 text-text-main">Details</PillButton>
                  <PillButton variant="primary" className="w-full text-[10px] md:text-xs py-2">Apply</PillButton>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

      </div>
    </StudentLayout>
  );
};

export default StudentDashboard;