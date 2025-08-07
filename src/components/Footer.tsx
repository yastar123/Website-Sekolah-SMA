import React from 'react';
import { School, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* School Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <School className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">SMA Negeri 1 Jakarta</span>
            </div>
            <p className="text-gray-300 mb-4">
              Sekolah unggulan yang menghasilkan lulusan berkarakter, berprestasi, dan siap menghadapi tantangan global.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-blue-400 hover:text-blue-300 cursor-pointer" />
              <Twitter className="h-5 w-5 text-blue-400 hover:text-blue-300 cursor-pointer" />
              <Instagram className="h-5 w-5 text-pink-400 hover:text-pink-300 cursor-pointer" />
              <Youtube className="h-5 w-5 text-red-400 hover:text-red-300 cursor-pointer" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/profil" className="hover:text-white transition-colors">Profil Sekolah</a></li>
              <li><a href="/informasi" className="hover:text-white transition-colors">Informasi</a></li>
              <li><a href="/akademik" className="hover:text-white transition-colors">Akademik</a></li>
              <li><a href="/berita" className="hover:text-white transition-colors">Berita</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Layanan</h3>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/administrasi" className="hover:text-white transition-colors">PPDB</a></li>
              <li><a href="/administrasi" className="hover:text-white transition-colors">Administrasi</a></li>
              <li><a href="/guru-siswa" className="hover:text-white transition-colors">Data Siswa</a></li>
              <li><a href="/kontak" className="hover:text-white transition-colors">Kontak</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
            <div className="space-y-3 text-gray-300">
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span className="text-sm">Jl. Diponegoro No. 123, Jakarta Pusat</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-blue-400" />
                <span className="text-sm">(021) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-blue-400" />
                <span className="text-sm">info@sman1jakarta.sch.id</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 SMA Negeri 1 Jakarta. Semua hak dilindungi.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;