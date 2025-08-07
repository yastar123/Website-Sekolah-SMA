import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  School, 
  Users, 
  GraduationCap, 
  Calendar, 
  Newspaper, 
  FileText, 
  Settings,
  LogOut,
  Award,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { logout } = useAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin' },
    { icon: School, label: 'Profil Sekolah', path: '/admin/profile' },
    { icon: GraduationCap, label: 'Siswa', path: '/admin/users' },
    { icon: Users, label: 'Guru', path: '/admin/teachers' },
    { icon: Calendar, label: 'Pengumuman', path: '/admin/announcements' },
    { icon: Newspaper, label: 'Berita', path: '/admin/news' },
    { icon: Calendar, label: 'Event', path: '/admin/events' },
    { icon: BookOpen, label: 'Fasilitas', path: '/admin/facilities' },
    { icon: Award, label: 'Prestasi', path: '/admin/achievements' },
    { icon: BookOpen, label: 'Ekstrakurikuler', path: '/admin/extracurricular' },
    { icon: FileText, label: 'Administrasi', path: '/admin/administration' },
    { icon: Settings, label: 'Pengaturan', path: '/admin/settings' },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-800 to-gray-900 text-white w-64 min-h-screen p-4 shadow-xl">
      <div className="mb-8">
        <div className="bg-white bg-opacity-10 rounded-xl p-4 backdrop-blur-sm">
          <h2 className="text-xl font-bold">Admin Dashboard</h2>
          <p className="text-gray-300 text-sm">SMA Negeri 1 Jakarta</p>
        </div>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                isActive 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-gray-300 hover:bg-white hover:bg-opacity-10 hover:text-white'
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-700">
        <button
          onClick={logout}
          className="flex items-center space-x-3 px-4 py-3 text-gray-300 hover:bg-red-600 hover:text-white rounded-lg transition-colors w-full"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;