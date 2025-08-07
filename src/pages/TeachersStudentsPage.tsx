import React, { useState } from 'react';
import { Users, GraduationCap, Search, Filter, Mail, Phone, MapPin } from 'lucide-react';
import { useData } from '../hooks/useData';

const TeachersStudentsPage: React.FC = () => {
  const { teachers, students } = useData();
  const [activeTab, setActiveTab] = useState<'teachers' | 'students' | 'alumni'>('teachers');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState('');

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredStudents = students.filter(student =>
    (student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
     student.nis.includes(searchTerm)) &&
    (filterClass === '' || student.class.includes(filterClass))
  );

  const uniqueClasses = [...new Set(students.map(s => s.class))];

  const alumniData = [
    {
      id: '1',
      name: 'Dr. Sarah Wijaya',
      graduationYear: '2010',
      currentPosition: 'Dokter Spesialis Jantung',
      company: 'RS Harapan Kita',
      photo: 'https://images.pexels.com/photos/5327585/pexels-photo-5327585.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '2',
      name: 'Ir. Budi Santoso, M.T.',
      graduationYear: '2008',
      currentPosition: 'Senior Software Engineer',
      company: 'Google Indonesia',
      photo: 'https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: '3',
      name: 'Siti Nurhaliza, S.E., M.M.',
      graduationYear: '2012',
      currentPosition: 'Marketing Director',
      company: 'PT Unilever Indonesia',
      photo: 'https://images.pexels.com/photos/5327921/pexels-photo-5327921.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Data Guru & Siswa</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Informasi lengkap tentang tenaga pengajar, siswa aktif, dan alumni SMA Negeri 1 Jakarta
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('teachers')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'teachers'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Users className="h-5 w-5 inline mr-2" />
              Guru & Staff
            </button>
            <button
              onClick={() => setActiveTab('students')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'students'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <GraduationCap className="h-5 w-5 inline mr-2" />
              Siswa Aktif
            </button>
            <button
              onClick={() => setActiveTab('alumni')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'alumni'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <GraduationCap className="h-5 w-5 inline mr-2" />
              Alumni
            </button>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder={`Cari ${activeTab === 'teachers' ? 'guru' : activeTab === 'students' ? 'siswa' : 'alumni'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            {activeTab === 'students' && (
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={filterClass}
                  onChange={(e) => setFilterClass(e.target.value)}
                  className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Semua Kelas</option>
                  {uniqueClasses.map(className => (
                    <option key={className} value={className}>{className}</option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Content */}
        {activeTab === 'teachers' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTeachers.map((teacher) => (
              <div key={teacher.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img src={teacher.photo} alt={teacher.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{teacher.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{teacher.subject}</p>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <p><strong>Pendidikan:</strong> {teacher.education}</p>
                    <p><strong>Pengalaman:</strong> {teacher.experience}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="flex-1 bg-blue-50 text-blue-600 py-2 px-3 rounded-lg hover:bg-blue-100 transition-colors text-sm">
                      <Mail className="h-4 w-4 inline mr-1" />
                      Email
                    </button>
                    <button className="flex-1 bg-green-50 text-green-600 py-2 px-3 rounded-lg hover:bg-green-100 transition-colors text-sm">
                      <Phone className="h-4 w-4 inline mr-1" />
                      Kontak
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'students' && (
          <div>
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Foto</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Nama</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">NIS</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Kelas</th>
                      <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredStudents.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <img src={student.photo} alt={student.name} className="h-12 w-12 rounded-full object-cover" />
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{student.nis}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            {student.class}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">Detail</button>
                          <button className="text-green-600 hover:text-green-900">Kontak</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'alumni' && (
          <div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {alumniData.map((alumni) => (
                <div key={alumni.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                  <img src={alumni.photo} alt={alumni.name} className="w-full h-48 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{alumni.name}</h3>
                    <p className="text-blue-600 font-medium mb-1">{alumni.currentPosition}</p>
                    <p className="text-gray-600 mb-3">{alumni.company}</p>
                    <div className="flex items-center text-sm text-gray-500 mb-4">
                      <GraduationCap className="h-4 w-4 mr-1" />
                      <span>Lulus {alumni.graduationYear}</span>
                    </div>
                    <button className="w-full bg-blue-50 text-blue-600 py-2 px-4 rounded-lg hover:bg-blue-100 transition-colors">
                      Lihat Profil
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-8 text-white text-center">
              <h3 className="text-2xl font-bold mb-4">Bergabung dengan Komunitas Alumni</h3>
              <p className="text-blue-100 mb-6">
                Tetap terhubung dengan sesama alumni dan dapatkan update terbaru dari almamater
              </p>
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Daftar Alumni
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TeachersStudentsPage;