import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-blue-400">EduLearn</h3>
            <p className="text-gray-400 text-sm">
              Platform pendidikan online terbaik untuk meningkatkan keterampilan dan pengetahuan Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Tautan Cepat</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Kursus
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kategori</h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Pemrograman</li>
              <li className="text-gray-400 text-sm">Desain Grafis</li>
              <li className="text-gray-400 text-sm">Bisnis</li>
              <li className="text-gray-400 text-sm">Bahasa</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Hubungi Kami</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>Email: info@edulearn.com</li>
              <li>Telepon: +62 812-3456-7890</li>
              <li>Alamat: Jakarta, Indonesia</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; 2025 EduLearn. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
