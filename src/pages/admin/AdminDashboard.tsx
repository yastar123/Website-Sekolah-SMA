import React from 'react';
import { Users, BookOpen, Calendar, Award, TrendingUp, Eye } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

const AdminDashboard: React.FC = () => {
  const stats = [
    {
      icon: Users,
      label: 'Total Siswa',
      value: '1,248',
      change: '+12%',
      trend: 'up'
    },
    {
      icon: BookOpen,
      label: 'Guru Aktif',
      value: '84',
      change: '+3%',
      trend: 'up'
    },
    {
      icon: Calendar,
      label: 'Event Bulan Ini',
      value: '12',
      change: '+25%',
      trend: 'up'
    },
    {
      icon: Award,
      label: 'Prestasi Tahun Ini',
      value: '28',
      change: '+40%',
      trend: 'up'
    }
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Selamat datang di panel admin SMA Negeri 1 Jakarta</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <stat.icon className="h-6 w-6 text-blue-600" />
                </div>
              </div>
              <div className="mt-4 flex items-center">
                <TrendingUp className="h-4 w-4 text-green-500 mr-1" />
                <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                <span className="text-sm text-gray-500 ml-2">dari bulan lalu</span>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Posts */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Aktivitas Terbaru</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="bg-blue-100 p-2 rounded-xl">
                  <Calendar className="h-4 w-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Event baru ditambahkan</p>
                  <p className="text-sm text-gray-500">Seminar Karir dan Perguruan Tinggi</p>
                  <p className="text-xs text-gray-400">2 jam yang lalu</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-green-100 p-2 rounded-xl">
                  <Award className="h-4 w-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Prestasi baru</p>
                  <p className="text-sm text-gray-500">Juara 1 Olimpiade Matematika</p>
                  <p className="text-xs text-gray-400">1 hari yang lalu</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="bg-orange-100 p-2 rounded-xl">
                  <BookOpen className="h-4 w-4 text-orange-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Berita dipublish</p>
                  <p className="text-sm text-gray-500">Kunjungan Industri ke PT. Teknologi Maju</p>
                  <p className="text-xs text-gray-400">2 hari yang lalu</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Aksi Cepat</h2>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-blue-50 hover:bg-blue-100 p-4 rounded-xl text-center transition-all duration-200 hover:shadow-md">
                <Calendar className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-blue-900">Tambah Event</p>
              </button>
              <button className="bg-green-50 hover:bg-green-100 p-4 rounded-xl text-center transition-all duration-200 hover:shadow-md">
                <BookOpen className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-green-900">Buat Berita</p>
              </button>
              <button className="bg-orange-50 hover:bg-orange-100 p-4 rounded-xl text-center transition-all duration-200 hover:shadow-md">
                <Award className="h-8 w-8 text-orange-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-orange-900">Tambah Prestasi</p>
              </button>
              <button className="bg-purple-50 hover:bg-purple-100 p-4 rounded-xl text-center transition-all duration-200 hover:shadow-md">
                <Users className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                <p className="text-sm font-medium text-purple-900">Kelola User</p>
              </button>
            </div>
          </div>

          {/* Recent Data Summary */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Ringkasan Data</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Berita Terbaru</span>
                <span className="text-sm font-semibold text-gray-900">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Event Mendatang</span>
                <span className="text-sm font-semibold text-gray-900">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Pengumuman Aktif</span>
                <span className="text-sm font-semibold text-gray-900">5</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Fasilitas</span>
                <span className="text-sm font-semibold text-gray-900">15</span>
              </div>
            </div>
          </div>
        </div>

        {/* Website Analytics */}
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Statistik Website</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <Eye className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">15,234</p>
              <p className="text-sm text-gray-600">Pengunjung Bulan Ini</p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <BookOpen className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">89</p>
              <p className="text-sm text-gray-600">Halaman Paling Populer</p>
            </div>
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3">
                <TrendingUp className="h-6 w-6 text-orange-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">+23%</p>
              <p className="text-sm text-gray-600">Pertumbuhan Traffic</p>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;