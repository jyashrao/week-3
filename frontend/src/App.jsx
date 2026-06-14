// src/App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import LandingPage from './pages/LandingPage';
import StudentDashboard from './pages/StudentDashboard';
import Support from './pages/Support';
import WhatsAppButton from './components/ui/WhatsAppButton';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';

import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';
import AdminCourses from './pages/AdminCourses';
import AdminInternships from './pages/AdminInternships';
import AdminTraining from './pages/AdminTraining';
import AdminBlogs from './pages/AdminBlogs';

import EducatorDashboard from './pages/EducatorDashboard';
import EducatorCourses from './pages/EducatorCourses';
import CourseEditor from './pages/CourseEditor';
import EducatorStudents from './pages/EducatorStudents';
import WriteBlog from './pages/WriteBlog';
import Profile from './pages/Profile';
import SupportManagement from './pages/SupportManagement';

function App() {
  const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={googleClientId || ""}>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Student Routes */}
          <Route 
            path="/dashboard" 
            element={
              <ProtectedRoute>
                <StudentDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/profile" 
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/support" 
            element={
              <ProtectedRoute>
                <Support />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/support/manage" 
            element={
              <ProtectedRoute>
                <SupportManagement />
              </ProtectedRoute>
            } 
          />

          {/* Admin Routes */}
          <Route 
            path="/admin/dashboard" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute>
                <UserManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/courses" 
            element={
              <ProtectedRoute>
                <AdminCourses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/internships" 
            element={
              <ProtectedRoute>
                <AdminInternships />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/training" 
            element={
              <ProtectedRoute>
                <AdminTraining />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/blogs" 
            element={
              <ProtectedRoute>
                <AdminBlogs />
              </ProtectedRoute>
            } 
          />

          {/* Educator Routes */}
          <Route 
            path="/educator/dashboard" 
            element={
              <ProtectedRoute>
                <EducatorDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/educator/courses" 
            element={
              <ProtectedRoute>
                <EducatorCourses />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/educator/courses/:id" 
            element={
              <ProtectedRoute>
                <CourseEditor />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/educator/students" 
            element={
              <ProtectedRoute>
                <EducatorStudents />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/educator/blog" 
            element={
              <ProtectedRoute>
                <WriteBlog />
              </ProtectedRoute>
            } 
          />
        </Routes>
        <WhatsAppButton />
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;
