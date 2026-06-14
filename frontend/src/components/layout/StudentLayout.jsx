import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  Search, Bell, LayoutDashboard, PlayCircle, 
  Briefcase, Edit3, Folder, LogOut, LifeBuoy, Menu, X,
  Users, Target, User
} from 'lucide-react';

const StudentLayout = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isActive = (path) => location.pathname === path;
  
  // Safe parsing of userInfo
  let userInfo = {};
  try {
    userInfo = JSON.parse(localStorage.getItem('userInfo') || '{}');
  } catch (e) {
    console.error("Failed to parse userInfo", e);
  }

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    navigate('/');
  };

  const NavContent = () => (
    <>
      {/* Logo Area */}
      <div className="h-20 flex items-center px-8 border-b border-gray-100">
        <Link to="/" className="font-extrabold text-2xl tracking-tight text-text-main">Enginow</Link>
        {isMobileMenuOpen && (
          <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="ml-auto p-2 text-text-muted hover:text-text-main lg:hidden"
          >
            <X size={24} />
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto relative z-10">
        <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mb-4">Menu</p>
        
        {userInfo.role === 'Admin' ? (
          <>
            <Link 
              to="/admin/dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/dashboard') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LayoutDashboard size={20} /> Overview
            </Link>
            <Link 
              to="/profile" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/profile') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <User size={20} /> Personal Info
            </Link>
            <Link 
              to="/admin/users" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/users') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Users size={20} /> User Management
            </Link>

            <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mt-8 mb-4">Content Control</p>
            <Link 
              to="/admin/courses" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/courses') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <PlayCircle size={20} /> Manage Courses
            </Link>
            <Link 
              to="/admin/internships" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/internships') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Briefcase size={20} /> Internships
            </Link>
            <Link 
              to="/admin/training" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/training') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Target size={20} /> Training Programs
            </Link>

            <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mt-8 mb-4">Community</p>
            <Link 
              to="/admin/blogs" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/admin/blogs') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Edit3 size={20} /> Blog Moderation
            </Link>
            <Link 
              to="/support/manage" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/support/manage') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LifeBuoy size={20} /> Support Center
            </Link>
          </>
        ) : userInfo.role === 'Educator' ? (
          <>
            <Link 
              to="/educator/dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/educator/dashboard') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link 
              to="/profile" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/profile') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <User size={20} /> Personal Info
            </Link>
            <Link 
              to="/educator/courses" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/educator/courses') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <PlayCircle size={20} /> My Courses
            </Link>
            <Link 
              to="/educator/students" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/educator/students') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Users size={20} /> Student Tracking
            </Link>

            <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mt-8 mb-4">Community</p>
            <Link 
              to="/educator/blog" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/educator/blog') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <Edit3 size={20} /> Post Blog
            </Link>
            <Link 
              to="/support/manage" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/support/manage') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LifeBuoy size={20} /> Support Center
            </Link>
          </>
        ) : (
          <>
            <Link 
              to="/dashboard" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/dashboard') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LayoutDashboard size={20} /> Dashboard
            </Link>
            <Link 
              to="/profile" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/profile') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <User size={20} /> Personal Info
            </Link>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-gray-50 hover:text-text-main rounded-xl font-medium transition-all">
              <PlayCircle size={20} /> My Courses
            </a>
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-gray-50 hover:text-text-main rounded-xl font-medium transition-all">
              <Briefcase size={20} /> Internships
            </a>
            
            <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mt-8 mb-4">System</p>
            
            <Link 
              to="/support" 
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${isActive('/support') ? 'bg-accent-blue/10 text-accent-blue' : 'text-text-muted hover:bg-gray-50 hover:text-text-main'}`}
            >
              <LifeBuoy size={20} /> Support Center
            </Link>
            
            <p className="px-4 text-xs font-bold text-text-muted uppercase tracking-wider mt-8 mb-4">Community</p>
            
            <a href="#" className="flex items-center justify-between px-4 py-3 text-text-muted hover:bg-gray-50 hover:text-text-main rounded-xl font-medium transition-all group">
              <div className="flex items-center gap-3">
                <Edit3 size={20} /> Student Blog
              </div>
              <span className="text-[10px] bg-accent-blue text-white px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">Write</span>
            </a>
            
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-gray-50 hover:text-text-main rounded-xl font-medium transition-all">
              <Folder size={20} /> Resources
            </a>
          </>
        )}
      </nav>

      {/* Bottom Logout */}
      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-text-muted hover:bg-red-50 hover:text-red-500 rounded-xl font-medium transition-all cursor-pointer"
        >
          <LogOut size={20} /> Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-white flex transition-colors duration-300 relative">
      
      {/* Ambient Background Glows */}
      <div className="fixed top-0 left-0 w-[500px] h-[500px] bg-accent-blue/5 rounded-full blur-[100px] -translate-x-1/4 -translate-y-1/4 pointer-events-none z-0" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[100px] translate-x-1/4 translate-y-1/4 pointer-events-none z-0" />

      {/* ==========================================
          MOBILE SIDEBAR OVERLAY
          ========================================== */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-[60] lg:hidden backdrop-blur-sm transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* ==========================================
          LEFT SIDEBAR (Fixed / Drawer)
          ========================================== */}
      <aside className={`
        fixed h-screen flex flex-col z-[70] border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 lg:w-64
        ${isMobileMenuOpen ? 'translate-x-0 w-[280px]' : '-translate-x-full'}
      `}>
        <NavContent />
      </aside>

      {/* ==========================================
          MAIN CONTENT AREA (Right Side)
          ========================================== */}
      <div className="flex-1 flex flex-col min-h-screen relative z-10 lg:ml-64 w-full max-w-full overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-16 md:h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40 px-3 md:px-8 flex items-center justify-between transition-colors duration-300">
          
          <div className="flex items-center gap-2 md:gap-4">
            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-1.5 md:p-2 text-text-muted hover:text-text-main lg:hidden"
            >
              <Menu size={20} className="md:w-6 md:h-6" />
            </button>

            {/* Search Bar */}
            <div className="relative w-32 sm:w-48 md:w-96">
              <Search className="absolute left-2.5 md:left-3 top-1/2 -translate-y-1/2 text-text-muted" size={14} className="md:w-[18px] md:h-[18px]" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="w-full pl-8 md:pl-10 pr-3 md:pr-4 py-1.5 md:py-2.5 bg-gray-50 border-transparent focus:bg-white focus:border-accent-blue/40 rounded-full text-xs md:text-sm font-medium text-text-main transition-all outline-none placeholder:text-text-muted"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-6">
            <div className="hidden xl:flex gap-4 text-sm font-bold text-text-muted">
              <a href="#" className="hover:text-text-main">Get App</a>
              <a href="#" className="hover:text-text-main">Community</a>
            </div>
            
            <div className="h-6 w-px bg-gray-100 hidden xl:block"></div> {/* Divider */}

            <button className="relative text-text-muted hover:text-text-main transition-colors p-1">
              <Bell size={20} className="md:w-[22px] md:h-[22px]" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 md:w-2.5 md:h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            
            {/* User Profile Avatar */}
            <div className="flex items-center gap-2 md:gap-3">
              <span className="hidden sm:block text-xs md:text-sm font-bold text-text-main truncate max-w-[80px] lg:max-w-none">
                {userInfo.name?.split(' ')[0] || 'Student'}
              </span>
              {userInfo.picture ? (
                <img src={userInfo.picture} alt="Profile" className="w-7 h-7 md:w-10 md:h-10 rounded-full object-cover border-2 border-white/20 shadow-sm" />
              ) : (
                <div className="w-7 h-7 md:w-10 md:h-10 rounded-full bg-accent-blue text-white flex items-center justify-center font-bold text-xs md:text-lg cursor-pointer hover:shadow-md transition-shadow">
                  {userInfo.name?.charAt(0) || 'S'}
                </div>
              )}
            </div>
          </div>
        </header>

        {/* The dynamic page content gets injected here */}
        <main className="flex-1 p-2 sm:p-4 md:p-8">
          {children}
        </main>

      </div>
    </div>
  );
};

export default StudentLayout;
