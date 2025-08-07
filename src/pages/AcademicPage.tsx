import React, { useState } from 'react';
import { BookOpen, Users, Download, Play, FileText, Award, Clock, Target } from 'lucide-react';
import { useData } from '../hooks/useData';

const AcademicPage: React.FC = () => {
  const { extracurriculars } = useData();
  const [activeTab, setActiveTab] = useState<'curriculum' | 'extracurricular' | 'digital' | 'online'>('curriculum');

  const curriculumData = [
    {
      grade: 'Kelas X',
      subjects: [
        { name: 'Matematika', hours: 4, description: 'Aljabar, Geometri, Trigonometri' },
        { name: 'Bahasa Indonesia', hours: 4, description: 'Sastra, Tata Bahasa, Menulis' },
        { name: 'Bahasa Inggris', hours: 3, description: 'Grammar, Speaking, Listening' },
        { name: 'Fisika', hours: 3, description: 'Mekanika, Termodinamika' },
        { name: 'Kimia', hours: 3, description: 'Struktur Atom, Ikatan Kimia' },
        { name: 'Biologi', hours: 3, description: 'Sel, Jaringan, Sistem Organ' },
        { name: 'Sejarah', hours: 2, description: 'Sejarah Indonesia dan Dunia' },
        { name: 'Geografi', hours: 2, description: 'Geografi Fisik dan Sosial' },
        { name: 'PKn', hours: 2, description: 'Pancasila dan Kewarganegaraan' },
        { name: 'Agama', hours: 2, description: 'Pendidikan Agama dan Budi Pekerti' }
      ]
    },
    {
      grade: 'Kelas XI IPA',
      subjects: [
        { name: 'Matematika', hours: 4, description: 'Kalkulus, Statistika' },
        { name: 'Fisika', hours: 4, description: 'Gelombang, Optik, Listrik' },
        { name: 'Kimia', hours: 4, description: 'Termokimia, Kesetimbangan' },
        { name: 'Biologi', hours: 4, description: 'Genetika, Evolusi, Ekologi' },
        { name: 'Bahasa Indonesia', hours: 3, description: 'Sastra Modern, Kritik' },
        { name: 'Bahasa Inggris', hours: 3, description: 'Academic English' }
      ]
    },
    {
      grade: 'Kelas XI IPS',
      subjects: [
        { name: 'Matematika', hours: 3, description: 'Matematika Terapan' },
        { name: 'Sejarah', hours: 4, description: 'Sejarah Indonesia Kontemporer' },
        { name: 'Geografi', hours: 4, description: 'Geografi Regional' },
        { name: 'Ekonomi', hours: 4, description: 'Mikro dan Makro Ekonomi' },
        { name: 'Sosiologi', hours: 3, description: 'Struktur Sosial, Perubahan' },
        { name: 'Bahasa Indonesia', hours: 3, description: 'Sastra Modern, Kritik' }
      ]
    }
  ];

  const digitalBooks = [
    {
      id: '1',
      title: 'Matematika Kelas XII',
      subject: 'Matematika',
      grade: 'XII',
      author: 'Tim Penulis Kemendikbud',
      pages: 324,
      downloadUrl: '#',
      coverImage: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '2',
      title: 'Fisika untuk SMA',
      subject: 'Fisika',
      grade: 'XI',
      author: 'Dr. Ahmad Susanto',
      pages: 456,
      downloadUrl: '#',
      coverImage: 'https://images.pexels.com/photos/256541/pexels-photo-256541.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: '3',
      title: 'Bahasa Indonesia Modern',
      subject: 'Bahasa Indonesia',
      grade: 'X',
      author: 'Prof. Siti Nurhaliza',
      pages: 278,
      downloadUrl: '#',
      coverImage: 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const onlineClasses = [
    {
      id: '1',
      title: 'Kalkulus Integral - Kelas XII IPA',
      teacher: 'Drs. Ahmad Wahyudi, M.Pd.',
      subject: 'Matematika',
      duration: '90 menit',
      students: 32,
      status: 'live',
      thumbnail: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      title: 'Teks Eksposisi - Kelas XI',
      teacher: 'Siti Nurhaliza, S.Pd., M.Pd.',
      subject: 'Bahasa Indonesia',
      duration: '60 menit',
      students: 28,
      status: 'scheduled',
      thumbnail: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      title: 'Hukum Newton - Kelas X',
      teacher: 'Dr. Budi Santoso, M.Si.',
      subject: 'Fisika',
      duration: '75 menit',
      students: 35,
      status: 'recorded',
      thumbnail: 'https://images.pexels.com/photos/5212361/pexels-photo-5212361.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Akademik</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Sistem pembelajaran modern dengan kurikulum terkini, ekstrakurikuler beragam, dan fasilitas digital lengkap
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('curriculum')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'curriculum'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <BookOpen className="h-5 w-5 inline mr-2" />
              Kurikulum
            </button>
            <button
              onClick={() => setActiveTab('extracurricular')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'extracurricular'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Award className="h-5 w-5 inline mr-2" />
              Ekstrakurikuler
            </button>
            <button
              onClick={() => setActiveTab('digital')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'digital'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <FileText className="h-5 w-5 inline mr-2" />
              Buku Digital
            </button>
            <button
              onClick={() => setActiveTab('online')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'online'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Play className="h-5 w-5 inline mr-2" />
              Kelas Online
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'curriculum' && (
          <div className="space-y-8">
            {curriculumData.map((grade, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <Target className="h-6 w-6 text-blue-600 mr-2" />
                  {grade.grade}
                </h2>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {grade.subjects.map((subject, subIndex) => (
                    <div key={subIndex} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
                        <span className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
                          {subject.hours} jam/minggu
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm">{subject.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'extracurricular' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {extracurriculars.map((extra) => (
              <div key={extra.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img src={extra.image} alt={extra.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{extra.name}</h3>
                  <p className="text-gray-600 mb-4">{extra.description}</p>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2 text-blue-600" />
                      <span><strong>Pembimbing:</strong> {extra.instructor}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 mr-2 text-green-600" />
                      <span><strong>Jadwal:</strong> {extra.schedule}</span>
                    </div>
                  </div>
                  <button className="w-full bg-blue-50 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-100 transition-colors">
                    Daftar Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'digital' && (
          <div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {digitalBooks.map((book) => (
                <div key={book.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img src={book.coverImage} alt={book.title} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                        Kelas {book.grade}
                      </span>
                      <span className="text-sm text-gray-500">{book.pages} halaman</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{book.title}</h3>
                    <p className="text-blue-600 font-medium mb-1">{book.subject}</p>
                    <p className="text-gray-600 text-sm mb-4">oleh {book.author}</p>
                    <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center">
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'online' && (
          <div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {onlineClasses.map((classItem) => (
                <div key={classItem.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="relative">
                    <img src={classItem.thumbnail} alt={classItem.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-4 right-4">
                      {classItem.status === 'live' && (
                        <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                          LIVE
                        </span>
                      )}
                      {classItem.status === 'scheduled' && (
                        <span className="bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                          TERJADWAL
                        </span>
                      )}
                      {classItem.status === 'recorded' && (
                        <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                          REKAMAN
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{classItem.title}</h3>
                    <p className="text-blue-600 font-medium mb-1">{classItem.subject}</p>
                    <p className="text-gray-600 text-sm mb-4">{classItem.teacher}</p>
                    <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{classItem.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        <span>{classItem.students} siswa</span>
                      </div>
                    </div>
                    <button className={`w-full py-2 px-4 rounded-lg transition-colors flex items-center justify-center ${
                      classItem.status === 'live' 
                        ? 'bg-red-600 text-white hover:bg-red-700' 
                        : classItem.status === 'scheduled'
                        ? 'bg-orange-600 text-white hover:bg-orange-700'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}>
                      <Play className="h-4 w-4 mr-2" />
                      {classItem.status === 'live' ? 'Gabung Sekarang' : 
                       classItem.status === 'scheduled' ? 'Set Reminder' : 'Tonton Rekaman'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademicPage;