import { SchoolProfile, Teacher, Student, Announcement, News, Event, Facility, Achievement, Extracurricular } from '../types';

export const schoolProfile: SchoolProfile = {
  id: '1',
  name: 'SMA Negeri 1 Jakarta',
  vision: 'Menjadi sekolah unggulan yang menghasilkan lulusan berkarakter, berprestasi, dan siap menghadapi tantangan global.',
  mission: [
    'Menyelenggarakan pendidikan yang berkualitas dan berkarakter',
    'Mengembangkan potensi akademik dan non-akademik siswa secara optimal',
    'Menciptakan lingkungan belajar yang kondusif dan inovatif',
    'Membangun kemitraan yang harmonis dengan masyarakat',
    'Menerapkan teknologi informasi dalam proses pembelajaran'
  ],
  history: 'SMA Negeri 1 Jakarta didirikan pada tahun 1950 sebagai salah satu sekolah menengah atas pertama di Jakarta. Sekolah ini telah mengalami berbagai perkembangan dan modernisasi fasilitas untuk memberikan pendidikan terbaik bagi siswa-siswinya.',
  principal: {
    name: 'Dr. Siti Aminah, M.Pd.',
    photo: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400',
    message: 'Selamat datang di SMA Negeri 1 Jakarta. Kami berkomitmen untuk memberikan pendidikan terbaik dan membentuk generasi yang berkarakter serta berprestasi.'
  }
};

export const teachers: Teacher[] = [
  {
    id: '1',
    name: 'Drs. Ahmad Wahyudi, M.Pd.',
    subject: 'Matematika',
    photo: 'https://images.pexels.com/photos/5212339/pexels-photo-5212339.jpeg?auto=compress&cs=tinysrgb&w=400',
    education: 'S2 Pendidikan Matematika - Universitas Indonesia',
    experience: '15 tahun'
  },
  {
    id: '2',
    name: 'Siti Nurhaliza, S.Pd., M.Pd.',
    subject: 'Bahasa Indonesia',
    photo: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400',
    education: 'S2 Pendidikan Bahasa Indonesia - UGM',
    experience: '12 tahun'
  },
  {
    id: '3',
    name: 'Dr. Budi Santoso, M.Si.',
    subject: 'Fisika',
    photo: 'https://images.pexels.com/photos/5212361/pexels-photo-5212361.jpeg?auto=compress&cs=tinysrgb&w=400',
    education: 'S3 Fisika - ITB',
    experience: '18 tahun'
  }
];

export const students: Student[] = [
  {
    id: '1',
    name: 'Ahmad Rizki Pratama',
    class: 'XII IPA 1',
    nis: '2021001',
    photo: 'https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '2',
    name: 'Sari Dewi Lestari',
    class: 'XII IPA 2',
    nis: '2021002',
    photo: 'https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    id: '3',
    name: 'Muhammad Fajar Sidiq',
    class: 'XI IPS 1',
    nis: '2022001',
    photo: 'https://images.pexels.com/photos/5212354/pexels-photo-5212354.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const announcements: Announcement[] = [
  {
    id: '1',
    title: 'Pengumuman Ujian Tengah Semester',
    content: 'Ujian Tengah Semester akan dilaksanakan pada tanggal 15-20 Maret 2024. Siswa diharapkan mempersiapkan diri dengan baik.',
    date: '2024-03-01',
    type: 'academic',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Libur Hari Raya Nyepi',
    content: 'Sekolah libur pada tanggal 11 Maret 2024 dalam rangka Hari Raya Nyepi.',
    date: '2024-03-05',
    type: 'general',
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Pendaftaran Ekstrakurikuler',
    content: 'Pendaftaran ekstrakurikuler untuk semester genap dibuka hingga 20 Maret 2024.',
    date: '2024-03-08',
    type: 'event',
    priority: 'medium'
  }
];

export const news: News[] = [
  {
    id: '1',
    title: 'SMA Negeri 1 Jakarta Raih Juara 1 Olimpiade Sains Nasional',
    content: 'Tim Olimpiade Sains SMA Negeri 1 Jakarta berhasil meraih juara 1 pada Olimpiade Sains Nasional tingkat SMA bidang Matematika.',
    date: '2024-03-10',
    author: 'Admin Sekolah',
    image: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Prestasi'
  },
  {
    id: '2',
    title: 'Kunjungan Industri ke PT. Teknologi Maju',
    content: 'Siswa kelas XI IPA melakukan kunjungan industri ke PT. Teknologi Maju untuk mengenal lebih dekat dunia kerja.',
    date: '2024-03-08',
    author: 'Guru Pembimbing',
    image: 'https://images.pexels.com/photos/5428010/pexels-photo-5428010.jpeg?auto=compress&cs=tinysrgb&w=600',
    category: 'Kegiatan'
  }
];

export const events: Event[] = [
  {
    id: '1',
    title: 'Pekan Olahraga dan Seni',
    date: '2024-04-15',
    time: '08:00 - 16:00',
    location: 'Lapangan Sekolah',
    description: 'Kegiatan tahunan yang menampilkan berbagai kompetisi olahraga dan seni.',
    image: 'https://images.pexels.com/photos/1587927/pexels-photo-1587927.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '2',
    title: 'Seminar Karir dan Perguruan Tinggi',
    date: '2024-04-20',
    time: '09:00 - 12:00',
    location: 'Aula Sekolah',
    description: 'Seminar untuk memberikan informasi tentang pilihan karir dan perguruan tinggi.',
    image: 'https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

export const facilities: Facility[] = [
  {
    id: '1',
    name: 'Laboratorium Komputer',
    description: 'Laboratorium komputer dengan 40 unit PC terbaru dan koneksi internet berkecepatan tinggi.',
    image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: '40 siswa'
  },
  {
    id: '2',
    name: 'Perpustakaan',
    description: 'Perpustakaan dengan koleksi lebih dari 10.000 buku dan ruang baca yang nyaman.',
    image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: '100 siswa'
  },
  {
    id: '3',
    name: 'Laboratorium Sains',
    description: 'Laboratorium sains lengkap untuk praktikum Fisika, Kimia, dan Biologi.',
    image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=600',
    capacity: '30 siswa'
  }
];

export const achievements: Achievement[] = [
  {
    id: '1',
    title: 'Juara 1 Olimpiade Matematika Tingkat Provinsi',
    description: 'Ahmad Rizki Pratama meraih juara 1 pada Olimpiade Matematika tingkat Provinsi DKI Jakarta.',
    date: '2024-02-15',
    category: 'Akademik',
    image: 'https://images.pexels.com/photos/5427674/pexels-photo-5427674.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '2',
    title: 'Juara 2 Lomba Debat Bahasa Inggris',
    description: 'Tim debat SMA Negeri 1 Jakarta meraih juara 2 pada lomba debat bahasa Inggris tingkat nasional.',
    date: '2024-01-20',
    category: 'Bahasa',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];

export const extracurriculars: Extracurricular[] = [
  {
    id: '1',
    name: 'Paskibra',
    description: 'Pasukan Pengibar Bendera yang bertugas dalam upacara bendera dan kegiatan kenegaraan.',
    instructor: 'Bapak Joko Susilo, S.Pd.',
    schedule: 'Selasa, Kamis 15:30-17:00',
    image: 'https://images.pexels.com/photos/8566472/pexels-photo-8566472.jpeg?auto=compress&cs=tinysrgb&w=600'
  },
  {
    id: '2',
    name: 'Klub Sains',
    description: 'Wadah untuk mengembangkan minat dan bakat siswa dalam bidang sains dan teknologi.',
    instructor: 'Ibu Ratna Sari, S.Si.',
    schedule: 'Senin, Rabu 15:30-17:00',
    image: 'https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=600'
  }
];