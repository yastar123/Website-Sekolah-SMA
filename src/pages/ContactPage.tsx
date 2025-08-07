import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    type: 'general'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Pesan Anda berhasil dikirim! Kami akan merespons dalam 1x24 jam.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      type: 'general'
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Alamat',
      content: 'Jl. Diponegoro No. 123, Jakarta Pusat 10430',
      color: 'text-blue-600'
    },
    {
      icon: Phone,
      title: 'Telepon',
      content: '(021) 123-4567 / (021) 123-4568',
      color: 'text-green-600'
    },
    {
      icon: Mail,
      title: 'Email',
      content: 'info@sman1jakarta.sch.id',
      color: 'text-purple-600'
    },
    {
      icon: Clock,
      title: 'Jam Operasional',
      content: 'Senin - Jumat: 07:00 - 16:00\nSabtu: 07:00 - 12:00',
      color: 'text-orange-600'
    }
  ];

  const departments = [
    {
      name: 'Kepala Sekolah',
      phone: '(021) 123-4567 ext. 101',
      email: 'kepsek@sman1jakarta.sch.id'
    },
    {
      name: 'Wakil Kepala Sekolah',
      phone: '(021) 123-4567 ext. 102',
      email: 'wakasek@sman1jakarta.sch.id'
    },
    {
      name: 'Tata Usaha',
      phone: '(021) 123-4567 ext. 103',
      email: 'tu@sman1jakarta.sch.id'
    },
    {
      name: 'Kesiswaan',
      phone: '(021) 123-4567 ext. 104',
      email: 'kesiswaan@sman1jakarta.sch.id'
    },
    {
      name: 'Kurikulum',
      phone: '(021) 123-4567 ext. 105',
      email: 'kurikulum@sman1jakarta.sch.id'
    },
    {
      name: 'Humas',
      phone: '(021) 123-4567 ext. 106',
      email: 'humas@sman1jakarta.sch.id'
    }
  ];

  const socialMedia = [
    { icon: Facebook, name: 'Facebook', url: '#', color: 'text-blue-600 hover:text-blue-700' },
    { icon: Twitter, name: 'Twitter', url: '#', color: 'text-blue-400 hover:text-blue-500' },
    { icon: Instagram, name: 'Instagram', url: '#', color: 'text-pink-600 hover:text-pink-700' },
    { icon: Youtube, name: 'YouTube', url: '#', color: 'text-red-600 hover:text-red-700' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Kontak Kami</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hubungi kami untuk informasi lebih lanjut, pertanyaan, atau saran. Kami siap membantu Anda.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <MessageCircle className="h-8 w-8 text-blue-600 mr-3" />
                <h2 className="text-2xl font-bold text-gray-900">Kirim Pesan</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">No. Telepon</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Kategori *</label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="general">Informasi Umum</option>
                      <option value="admission">Pendaftaran</option>
                      <option value="academic">Akademik</option>
                      <option value="complaint">Pengaduan</option>
                      <option value="suggestion">Saran</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subjek *</label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Pesan *</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  <Send className="h-5 w-5 mr-2" />
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>

          {/* Contact Info Sidebar */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Informasi Kontak</h3>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`p-3 rounded-lg bg-gray-50`}>
                      <info.icon className={`h-6 w-6 ${info.color}`} />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-1">{info.title}</h4>
                      <p className="text-gray-600 text-sm whitespace-pre-line">{info.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Departments */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Kontak Departemen</h3>
              <div className="space-y-4">
                {departments.map((dept, index) => (
                  <div key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                    <h4 className="font-medium text-gray-900 mb-2">{dept.name}</h4>
                    <div className="space-y-1 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Phone className="h-3 w-3 mr-2" />
                        <span>{dept.phone}</span>
                      </div>
                      <div className="flex items-center">
                        <Mail className="h-3 w-3 mr-2" />
                        <span>{dept.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Media Sosial</h3>
              <div className="grid grid-cols-2 gap-4">
                {socialMedia.map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    className={`flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:shadow-md transition-all ${social.color}`}
                  >
                    <social.icon className="h-6 w-6 mr-2" />
                    <span className="font-medium">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <MapPin className="h-6 w-6 text-blue-600 mr-2" />
              Lokasi Sekolah
            </h2>
            <p className="text-gray-600 mb-6">
              SMA Negeri 1 Jakarta terletak di lokasi strategis di pusat kota Jakarta, mudah diakses dengan berbagai transportasi umum.
            </p>
          </div>
          <div className="h-96 bg-gray-200 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">Google Maps akan ditampilkan di sini</p>
              <p className="text-sm text-gray-400 mt-2">Jl. Diponegoro No. 123, Jakarta Pusat 10430</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Pertanyaan yang Sering Diajukan</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Bagaimana cara mendaftar sebagai siswa baru?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Anda dapat mendaftar melalui halaman PPDB online atau datang langsung ke sekolah pada jam operasional.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Apakah tersedia program beasiswa?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Ya, kami menyediakan berbagai program beasiswa untuk siswa berprestasi dan kurang mampu.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Bagaimana sistem pembelajaran online?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Kami menggunakan platform e-learning modern dengan fitur video conference dan materi digital.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Apakah ada program pertukaran pelajar?</h3>
              <p className="text-gray-600 text-sm mb-4">
                Ya, kami memiliki program pertukaran dengan sekolah-sekolah di dalam dan luar negeri.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;