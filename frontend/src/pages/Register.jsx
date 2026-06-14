import React, { useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from '../components/ui/GlassCard';
import PillButton from '../components/ui/PillButton';
import { register, googleLogin } from '../services/api';
import { UserPlus, Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ 
    name: '', 
    email: '', 
    password: '', 
    confirmPassword: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const data = await googleLogin(credentialResponse.credential);
      localStorage.setItem('userInfo', JSON.stringify(data));
      localStorage.setItem('token', data.token);
      
      if (data.role === 'Admin') {
        navigate('/admin/dashboard');
      } else if (data.role === 'Educator') {
        navigate('/educator/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError('Google Sign Up failed. Please try again.');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match');
    }

    setLoading(true);
    try {
      const data = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });
      localStorage.setItem('userInfo', JSON.stringify(data));
      localStorage.setItem('token', data.token);
      
      if (data.role === 'Admin') {
        navigate('/admin/dashboard');
      } else if (data.role === 'Educator') {
        navigate('/educator/dashboard');
      } else {
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white p-4 md:p-6 transition-colors duration-300 overflow-hidden">
      {/* Dynamic Background Elements */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5 }}
        className="fixed top-0 left-0 w-[500px] h-[500px] bg-accent-blue/10 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" 
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-accent-blue/5 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md z-10"
      >
        <GlassCard className="p-8 md:p-10 flex flex-col shadow-2xl border-gray-100/50 bg-white/90 backdrop-blur-2xl relative overflow-hidden">
          {/* Subtle top glow */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-blue/20 to-transparent" />

          <div className="flex flex-col items-center text-center mb-8">
            <motion.div 
              whileHover={{ rotate: -10, scale: 1.1 }}
              className="w-16 h-16 bg-accent-blue/10 rounded-2xl flex items-center justify-center text-accent-blue mb-4 shadow-inner"
            >
              <UserPlus size={32} />
            </motion.div>
            <h1 className="text-3xl font-black text-text-main mb-2 tracking-tight">Sign Up</h1>
            <p className="text-text-muted font-medium text-sm">Join Enginow to start your engineering journey.</p>
          </div>

          <AnimatePresence mode="wait">
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-3 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold text-center flex items-center justify-center gap-2"
              >
                <div className="w-1 h-1 bg-red-600 rounded-full animate-ping" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="John Doe"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:bg-white focus:border-accent-blue/40 transition-all text-text-main text-sm font-medium"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" size={18} />
                <input 
                  type="email" 
                  placeholder="name@company.com"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:bg-white focus:border-accent-blue/40 transition-all text-text-main text-sm font-medium"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:bg-white focus:border-accent-blue/40 transition-all text-text-main text-sm font-medium"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-black uppercase tracking-widest text-text-muted ml-1">Confirm</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-accent-blue transition-colors" size={16} />
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-gray-50/50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-accent-blue/20 focus:bg-white focus:border-accent-blue/40 transition-all text-text-main text-sm font-medium"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  />
                </div>
              </div>
            </div>
            
            <motion.div whileTap={{ scale: 0.98 }}>
              <PillButton type="submit" variant="primary" className="w-full justify-center py-4 shadow-glow mt-2" disabled={loading}>
                {loading ? <Loader2 className="animate-spin" size={18} /> : 'Sign Up'} <ArrowRight size={18} />
              </PillButton>
            </motion.div>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-100"></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-text-muted shrink-0">Or continue with</span>
            <div className="flex-1 h-px bg-gray-100"></div>
          </div>

          <div className="w-full flex justify-center">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() => setError('Google Sign Up Failed')}
                theme="filled_blue"
                shape="pill"
                text="signup_with"
                width="350"
              />
            </motion.div>
          </div>

          <p className="mt-8 text-center text-sm text-text-muted font-medium">
            Already have an account? {' '}
            <Link to="/login" className="text-accent-blue font-black hover:underline transition-all">Sign In</Link>
          </p>
        </GlassCard>
      </motion.div>
    </div>
  );
};

export default Register;
