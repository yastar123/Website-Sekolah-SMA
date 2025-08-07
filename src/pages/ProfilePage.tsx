import React from 'react';
import { Users, Target, BookOpen, Award } from 'lucide-react';
import { useData } from '../hooks/useData';

const ProfilePage: React.FC = () => {
  const { schoolProfile, teachers, facilities, achievements } = useData();

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Profil Sekolah</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mengenal lebih dekat SMA Negeri 1 Jakarta
          </p>
        </div>

        {/* Vision & Mission */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 p-8 text-white text-center">
              <Target className="h-12 w-12 mx-auto mb-4" />
              <h2 className="text-3xl font-bold">Visi & Misi</h2>
            </div>
            <div className="p-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                    <Target className="h-6 w-6 text-blue-600 mr-2" />
                    Visi
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    {schoolProfile.vision}
                  </p>
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center">
                    <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                    Misi
                  </h3>
                  <ul className="space-y-3">
                    {schoolProfile.mission.map((item, index) => (
                      <li key={index} className="flex items-start">
                        <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-2 py-1 rounded-full mr-3 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* History */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Sejarah Sekolah</h2>
            <div className="prose max-w-none text-gray-700 text-lg leading-relaxed">
              <p>{schoolProfile.history}</p>
            </div>
          </div>
        </section>

        {/* Principal Message */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/3">
                <img 
                  src={schoolProfile.principal.photo} 
                  alt={schoolProfile.principal.name}
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-2/3 p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Kepala Sekolah</h2>
                <h3 className="text-xl font-semibold text-blue-700 mb-4">{schoolProfile.principal.name}</h3>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {schoolProfile.principal.message}
                </p>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-blue-800 font-medium">
                    "Mari bersama-sama kita wujudkan generasi yang berkarakter dan berprestasi."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Staff Highlights */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Staf Pengajar</h2>
            <p className="text-gray-600">Tim guru berkualitas dan berpengalaman</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {teachers.map((teacher) => (
              <div key={teacher.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img src={teacher.photo} alt={teacher.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{teacher.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{teacher.subject}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Pendidikan:</strong> {teacher.education}</p>
                    <p><strong>Pengalaman:</strong> {teacher.experience}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Facilities */}
        <section className="mb-16">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Fasilitas Sekolah</h2>
            <p className="text-gray-600">Fasilitas modern untuk mendukung proses pembelajaran</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {facilities.map((facility) => (
              <div key={facility.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img src={facility.image} alt={facility.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{facility.name}</h3>
                  <p className="text-gray-600 mb-3">{facility.description}</p>
                  {facility.capacity && (
                    <div className="flex items-center text-sm text-blue-600">
                      <Users className="h-4 w-4 mr-1" />
                      <span>Kapasitas: {facility.capacity}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section>
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Prestasi Sekolah</h2>
            <p className="text-gray-600">Pencapaian membanggakan yang telah diraih</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement) => (
              <div key={achievement.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img src={achievement.image} alt={achievement.title} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <Award className="h-5 w-5 text-orange-500 mr-2" />
                    <span className="bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
                      {achievement.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{achievement.title}</h3>
                  <p className="text-gray-600 mb-3">{achievement.description}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(achievement.date).toLocaleDateString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProfilePage;