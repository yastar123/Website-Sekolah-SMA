import React from 'react';
import { Calendar, Clock, MapPin, AlertCircle, BookOpen, FileText } from 'lucide-react';
import { useData } from '../hooks/useData';

const InformationPage: React.FC = () => {
  const { announcements, events } = useData();

  const priorityColors = {
    high: 'bg-red-100 text-red-800 border-red-200',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    low: 'bg-green-100 text-green-800 border-green-200'
  };

  const typeIcons = {
    academic: BookOpen,
    event: Calendar,
    general: FileText
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Informasi & Pengumuman</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dapatkan informasi terbaru tentang kegiatan akademik, pengumuman penting, dan agenda sekolah
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Pengumuman */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <AlertCircle className="h-8 w-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Pengumuman Terbaru</h2>
              </div>
              
              <div className="space-y-6">
                {announcements.map((announcement) => {
                  const IconComponent = typeIcons[announcement.type];
                  return (
                    <div key={announcement.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="bg-blue-100 p-2 rounded-lg">
                            <IconComponent className="h-5 w-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{announcement.title}</h3>
                            <p className="text-sm text-gray-500">
                              {new Date(announcement.date).toLocaleDateString('id-ID', {
                                weekday: 'long',
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                              })}
                            </p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${priorityColors[announcement.priority]}`}>
                          {announcement.priority === 'high' ? 'Penting' : 
                           announcement.priority === 'medium' ? 'Sedang' : 'Rendah'}
                        </span>
                      </div>
                      <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
                      <div className="mt-4 flex items-center text-sm text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded-full">
                          {announcement.type === 'academic' ? 'Akademik' :
                           announcement.type === 'event' ? 'Event' : 'Umum'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Kalender Akademik */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">Kalender Akademik</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">Semester Genap</span>
                  <span className="text-sm font-medium text-gray-900">Jan - Jun 2024</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">UTS</span>
                  <span className="text-sm font-medium text-gray-900">15-20 Mar</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-sm text-gray-600">UAS</span>
                  <span className="text-sm font-medium text-gray-900">15-25 Jun</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-sm text-gray-600">Libur Semester</span>
                  <span className="text-sm font-medium text-gray-900">26 Jun - 15 Jul</span>
                </div>
              </div>
            </div>

            {/* Event Mendatang */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Calendar className="h-6 w-6 text-purple-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">Event Mendatang</h3>
              </div>
              <div className="space-y-4">
                {events.slice(0, 3).map((event) => (
                  <div key={event.id} className="border-l-4 border-purple-500 pl-4 py-2">
                    <h4 className="font-medium text-gray-900 mb-1">{event.title}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Calendar className="h-3 w-3 mr-1" />
                        <span>{new Date(event.date).toLocaleDateString('id-ID')}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="h-3 w-3 mr-1" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Jadwal Pelajaran Hari Ini */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center mb-4">
                <Clock className="h-6 w-6 text-orange-600 mr-2" />
                <h3 className="text-xl font-semibold text-gray-900">Jadwal Hari Ini</h3>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <span className="text-sm font-medium text-gray-900">Matematika</span>
                    <p className="text-xs text-gray-500">Kelas XII IPA 1</p>
                  </div>
                  <span className="text-sm text-gray-600">07:30 - 09:00</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div>
                    <span className="text-sm font-medium text-gray-900">Bahasa Indonesia</span>
                    <p className="text-xs text-gray-500">Kelas XI IPS 2</p>
                  </div>
                  <span className="text-sm text-gray-600">09:15 - 10:45</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <div>
                    <span className="text-sm font-medium text-gray-900">Fisika</span>
                    <p className="text-xs text-gray-500">Kelas XII IPA 2</p>
                  </div>
                  <span className="text-sm text-gray-600">11:00 - 12:30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InformationPage;