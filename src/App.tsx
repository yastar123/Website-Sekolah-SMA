import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import InformationPage from './pages/InformationPage';
import TeachersStudentsPage from './pages/TeachersStudentsPage';
import AcademicPage from './pages/AcademicPage';
import AdministrationPage from './pages/AdministrationPage';
import NewsPage from './pages/NewsPage';
import ContactPage from './pages/ContactPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import AdminDashboard from './pages/admin/AdminDashboard';
import ProfileAdmin from './pages/admin/ProfileAdmin';
import TeachersAdmin from './pages/admin/TeachersAdmin';
import AnnouncementsAdmin from './pages/admin/AnnouncementsAdmin';
import NewsAdmin from './pages/admin/NewsAdmin';
import EventsAdmin from './pages/admin/EventsAdmin';
import FacilitiesAdmin from './pages/admin/FacilitiesAdmin';
import AchievementsAdmin from './pages/admin/AchievementsAdmin';
import ExtracurricularAdmin from './pages/admin/ExtracurricularAdmin';
import StudentsAdmin from './pages/admin/StudentsAdmin';
import { useAuth } from './hooks/useAuth';
import AdminLayout from './components/admin/AdminLayout';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }
  
  return user && user.role === 'admin' ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          {/* Public Routes */}
          <Route 
            path="/" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <HomePage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/profil" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <ProfilePage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/informasi" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <InformationPage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/guru-siswa" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <TeachersStudentsPage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/akademik" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <AcademicPage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/administrasi" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <AdministrationPage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/berita" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <NewsPage />
                <Footer />
              </>
            } 
          />
          <Route 
            path="/kontak" 
            element={
              <>
                <Navbar isMenuOpen={isMenuOpen} setIsMenuOpen={setIsMenuOpen} />
                <ContactPage />
                <Footer />
              </>
            } 
          />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected Admin Routes */}
          <Route 
            path="/admin" 
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/profile" 
            element={
              <ProtectedRoute>
                <ProfileAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/users" 
            element={
              <ProtectedRoute>
                <StudentsAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/teachers" 
            element={
              <ProtectedRoute>
                <TeachersAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/announcements" 
            element={
              <ProtectedRoute>
                <AnnouncementsAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/news" 
            element={
              <ProtectedRoute>
                <NewsAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/events" 
            element={
              <ProtectedRoute>
                <EventsAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/facilities" 
            element={
              <ProtectedRoute>
                <FacilitiesAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/achievements" 
            element={
              <ProtectedRoute>
                <AchievementsAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/extracurricular" 
            element={
              <ProtectedRoute>
                <ExtracurricularAdmin />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                      <h1 className="text-2xl font-bold text-gray-900 mb-4">Halaman Admin</h1>
                      <p className="text-gray-600">Fitur CRUD dalam pengembangan</p>
                    </div>
                  </div>
                </AdminLayout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;