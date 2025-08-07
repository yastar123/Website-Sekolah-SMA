import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Users, BookOpen, Calendar } from 'lucide-react';
import { useData } from '../hooks/useData';

const HomePage: React.FC = () => {
  const { schoolProfile, news, events } = useData();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div 
          className="relative bg-cover bg-center py-32"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/207692/pexels-photo-207692.jpeg?auto=compress&cs=tinysrgb&w=1200)'
          }}
        >
          <div className="absolute inset-0 bg-blue-900 opacity-80"></div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl font-bold mb-6">{schoolProfile.name}</h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto">{schoolProfile.vision}</p>
            <div className="space-x-4">
              <Link
                to="/profil"
                className="bg-white text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center"
              >
                Pelajari Lebih Lanjut <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/administrasi"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-colors"
              >
                Pendaftaran PPDB
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">1200+</h3>
              <p className="text-gray-600">Siswa Aktif</p>
            </div>
            <div className="p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-green-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">80+</h3>
              <p className="text-gray-600">Guru Berkualitas</p>
            </div>
            <div className="p-6">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-orange-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">50+</h3>
              <p className="text-gray-600">Prestasi</p>
            </div>
            <div className="p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-purple-700" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-2">74</h3>
              <p className="text-gray-600">Tahun Berdiri</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Berita Terbaru</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Ikuti perkembangan dan kegiatan terbaru di SMA Negeri 1 Jakarta</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {news.slice(0, 2).map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                <img src={item.image} alt={item.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 mb-4">{item.content}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span>{item.author}</span>
                    <span>{new Date(item.date).toLocaleDateString('id-ID')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              to="/berita"
              className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition-colors"
            >
              Lihat Semua Berita
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Kegiatan Mendatang</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Jangan lewatkan kegiatan-kegiatan menarik di sekolah</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {events.map((event) => (
              <div key={event.id} className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 hover:from-blue-100 hover:to-blue-200 transition-colors">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-700 text-white p-3 rounded-lg">
                    <Calendar className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{event.title}</h3>
                    <p className="text-gray-600 mb-3">{event.description}</p>
                    <div className="space-y-1 text-sm text-gray-600">
                      <p><strong>Tanggal:</strong> {new Date(event.date).toLocaleDateString('id-ID')}</p>
                      <p><strong>Waktu:</strong> {event.time}</p>
                      <p><strong>Lokasi:</strong> {event.location}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img 
                  src={schoolProfile.principal.photo} 
                  alt={schoolProfile.principal.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Sambutan Kepala Sekolah</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {schoolProfile.principal.message}
                </p>
                <div>
                  <h4 className="font-semibold text-gray-900">{schoolProfile.principal.name}</h4>
                  <p className="text-gray-600">Kepala Sekolah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;