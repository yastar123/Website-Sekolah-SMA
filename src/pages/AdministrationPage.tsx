import React, { useState } from 'react';
import { FileText, Download, DollarSign, BookOpen, Users, Calendar, AlertCircle, CheckCircle } from 'lucide-react';

const AdministrationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'ppdb' | 'fees' | 'rules' | 'documents'>('ppdb');
  const [formData, setFormData] = useState({
    fullName: '',
    birthPlace: '',
    birthDate: '',
    gender: '',
    address: '',
    parentName: '',
    parentPhone: '',
    email: '',
    previousSchool: '',
    nisn: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Formulir pendaftaran berhasil dikirim! Tim kami akan menghubungi Anda segera.');
    setFormData({
      fullName: '',
      birthPlace: '',
      birthDate: '',
      gender: '',
      address: '',
      parentName: '',
      parentPhone: '',
      email: '',
      previousSchool: '',
      nisn: ''
    });
  };

  const feeStructure = [
    {
      category: 'Biaya Pendaftaran',
      amount: 'Rp 200.000',
      description: 'Biaya administrasi pendaftaran siswa baru',
      dueDate: 'Saat pendaftaran'
    },
    {
      category: 'SPP Bulanan',
      amount: 'Rp 500.000',
      description: 'Sumbangan Pembinaan Pendidikan per bulan',
      dueDate: 'Tanggal 10 setiap bulan'
    },
    {
      category: 'Biaya Seragam',
      amount: 'Rp 800.000',
      description: 'Paket lengkap seragam sekolah (3 set)',
      dueDate: 'Sebelum masuk sekolah'
    },
    {
      category: 'Biaya Buku',
      amount: 'Rp 1.200.000',
      description: 'Paket buku pelajaran untuk 1 tahun',
      dueDate: 'Awal tahun ajaran'
    },
    {
      category: 'Biaya Kegiatan',
      amount: 'Rp 300.000',
      description: 'Biaya ekstrakurikuler dan kegiatan sekolah',
      dueDate: 'Per semester'
    }
  ];

  const schoolRules = [
    {
      category: 'Kedisiplinan',
      rules: [
        'Hadir tepat waktu sesuai jadwal yang ditentukan',
        'Menggunakan seragam sekolah dengan rapi dan lengkap',
        'Membawa kartu pelajar setiap hari',
        'Tidak diperbolehkan meninggalkan sekolah tanpa izin'
      ]
    },
    {
      category: 'Akademik',
      rules: [
        'Mengerjakan tugas dengan jujur dan tepat waktu',
        'Aktif mengikuti kegiatan pembelajaran',
        'Menjaga kebersihan dan kerapian kelas',
        'Tidak menyontek dalam ujian atau ulangan'
      ]
    },
    {
      category: 'Sosial',
      rules: [
        'Menghormati guru, staff, dan sesama siswa',
        'Tidak melakukan bullying dalam bentuk apapun',
        'Menjaga nama baik sekolah di dalam dan luar sekolah',
        'Berpartisipasi aktif dalam kegiatan sekolah'
      ]
    },
    {
      category: 'Fasilitas',
      rules: [
        'Menjaga kebersihan dan keutuhan fasilitas sekolah',
        'Tidak merusak atau mengotori properti sekolah',
        'Menggunakan fasilitas sesuai dengan fungsinya',
        'Melaporkan kerusakan fasilitas kepada petugas'
      ]
    }
  ];

  const documents = [
    {
      name: 'Brosur Sekolah 2024',
      type: 'PDF',
      size: '2.5 MB',
      description: 'Informasi lengkap tentang profil sekolah dan program pendidikan',
      downloadUrl: '#'
    },
    {
      name: 'Jadwal Pelajaran Semester Genap',
      type: 'PDF',
      size: '1.2 MB',
      description: 'Jadwal pelajaran untuk semua kelas semester genap 2024',
      downloadUrl: '#'
    },
    {
      name: 'Kalender Akademik 2024',
      type: 'PDF',
      size: '800 KB',
      description: 'Kalender kegiatan akademik dan non-akademik tahun 2024',
      downloadUrl: '#'
    },
    {
      name: 'Formulir Izin Siswa',
      type: 'PDF',
      size: '500 KB',
      description: 'Formulir untuk mengajukan izin tidak masuk sekolah',
      downloadUrl: '#'
    },
    {
      name: 'Panduan Ekstrakurikuler',
      type: 'PDF',
      size: '3.1 MB',
      description: 'Informasi lengkap tentang kegiatan ekstrakurikuler',
      downloadUrl: '#'
    },
    {
      name: 'Tata Tertib Sekolah',
      type: 'PDF',
      size: '1.8 MB',
      description: 'Peraturan dan tata tertib lengkap untuk siswa',
      downloadUrl: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Administrasi & Layanan</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Layanan administrasi lengkap untuk mendukung proses pendidikan yang optimal
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-xl p-1 shadow-lg">
            <button
              onClick={() => setActiveTab('ppdb')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'ppdb'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <Users className="h-5 w-5 inline mr-2" />
              PPDB
            </button>
            <button
              onClick={() => setActiveTab('fees')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'fees'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <DollarSign className="h-5 w-5 inline mr-2" />
              Biaya Sekolah
            </button>
            <button
              onClick={() => setActiveTab('rules')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'rules'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <BookOpen className="h-5 w-5 inline mr-2" />
              Tata Tertib
            </button>
            <button
              onClick={() => setActiveTab('documents')}
              className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                activeTab === 'documents'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              <FileText className="h-5 w-5 inline mr-2" />
              Dokumen
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'ppdb' && (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center mb-6">
                  <Users className="h-8 w-8 text-blue-600 mr-3" />
                  <h2 className="text-2xl font-bold text-gray-900">Formulir Pendaftaran Siswa Baru</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Lengkap *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">NISN *</label>
                      <input
                        type="text"
                        name="nisn"
                        value={formData.nisn}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tempat Lahir *</label>
                      <input
                        type="text"
                        name="birthPlace"
                        value={formData.birthPlace}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Tanggal Lahir *</label>
                      <input
                        type="date"
                        name="birthDate"
                        value={formData.birthDate}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Jenis Kelamin *</label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Pilih Jenis Kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Alamat Lengkap *</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      rows={3}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nama Orang Tua/Wali *</label>
                      <input
                        type="text"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">No. Telepon Orang Tua *</label>
                      <input
                        type="tel"
                        name="parentPhone"
                        value={formData.parentPhone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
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
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Asal Sekolah *</label>
                      <input
                        type="text"
                        name="previousSchool"
                        value={formData.previousSchool}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Kirim Formulir Pendaftaran
                  </button>
                </form>
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="space-y-6">
              <div className="bg-blue-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-blue-900 mb-4">Informasi PPDB 2024</h3>
                <div className="space-y-3 text-sm text-blue-800">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Pendaftaran: 1 Mei - 30 Juni 2024</span>
                  </div>
                  <div className="flex items-center">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span>Pengumuman: 15 Juli 2024</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-2" />
                    <span>Daftar Ulang: 20-25 Juli 2024</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-green-900 mb-4">Persyaratan</h3>
                <ul className="space-y-2 text-sm text-green-800">
                  <li>• Ijazah SMP/sederajat</li>
                  <li>• Kartu Keluarga</li>
                  <li>• Akta Kelahiran</li>
                  <li>• Pas foto 3x4 (3 lembar)</li>
                  <li>• Surat Keterangan Sehat</li>
                  <li>• Surat Keterangan Kelakuan Baik</li>
                </ul>
              </div>

              <div className="bg-orange-50 rounded-2xl p-6">
                <h3 className="text-lg font-semibold text-orange-900 mb-4">Kontak</h3>
                <div className="space-y-2 text-sm text-orange-800">
                  <p>📞 (021) 123-4567</p>
                  <p>📧 ppdb@sman1jakarta.sch.id</p>
                  <p>🕒 Senin-Jumat: 08:00-15:00</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fees' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <DollarSign className="h-8 w-8 text-green-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Struktur Biaya Sekolah</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {feeStructure.map((fee, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{fee.category}</h3>
                  <p className="text-2xl font-bold text-green-600 mb-3">{fee.amount}</p>
                  <p className="text-gray-600 text-sm mb-3">{fee.description}</p>
                  <div className="flex items-center text-sm text-gray-500">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{fee.dueDate}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <div className="flex items-start">
                <AlertCircle className="h-6 w-6 text-blue-600 mr-3 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold text-blue-900 mb-2">Informasi Penting</h3>
                  <ul className="space-y-1 text-blue-800 text-sm">
                    <li>• Biaya dapat dibayar secara cicilan dengan persetujuan sekolah</li>
                    <li>• Tersedia program beasiswa untuk siswa berprestasi dan kurang mampu</li>
                    <li>• Pembayaran dapat dilakukan melalui transfer bank atau langsung ke sekolah</li>
                    <li>• Biaya sewaktu-waktu dapat berubah sesuai kebijakan sekolah</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'rules' && (
          <div className="space-y-8">
            {schoolRules.map((section, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <BookOpen className="h-6 w-6 text-blue-600 mr-2" />
                  {section.category}
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {section.rules.map((rule, ruleIndex) => (
                    <div key={ruleIndex} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center mb-6">
              <FileText className="h-8 w-8 text-purple-600 mr-3" />
              <h2 className="text-2xl font-bold text-gray-900">Dokumen & Unduhan</h2>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {documents.map((doc, index) => (
                <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <FileText className="h-8 w-8 text-purple-600" />
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                      {doc.type}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{doc.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{doc.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{doc.size}</span>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center text-sm">
                      <Download className="h-4 w-4 mr-1" />
                      Download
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

export default AdministrationPage;