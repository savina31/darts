export default function AboutPage() {
  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tentang EduLearn</h1>
          <p className="text-xl text-blue-100">
            Misi kami adalah membuat pendidikan berkualitas dapat diakses oleh semua orang
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Visi & Misi Kami
              </h2>
              <p className="text-gray-600 mb-4 text-lg">
                EduLearn didirikan dengan visi untuk menciptakan ekosistem pembelajaran yang inklusif dan 
                berkualitas tinggi. Kami percaya bahwa setiap orang berhak mendapatkan akses ke pendidikan 
                terbaik, tanpa batasan geografis atau ekonomi.
              </p>
              <p className="text-gray-600 text-lg">
                Melalui platform kami, kami menghubungkan para ahli di berbagai bidang dengan siswa yang 
                ingin mengembangkan keterampilan mereka. Kami berkomitmen untuk terus berinovasi dan 
                meningkatkan pengalaman belajar online.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl h-96"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nilai-Nilai Kami
            </h2>
            <p className="text-xl text-gray-600">
              Prinsip yang memandu setiap langkah kami
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Inovasi</h3>
              <p className="text-gray-600">
                Kami terus berinovasi untuk memberikan pengalaman belajar terbaik dengan teknologi terkini
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Kolaborasi</h3>
              <p className="text-gray-600">
                Kami membangun komunitas pembelajar yang saling mendukung dan berbagi pengetahuan
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-lg text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Kualitas</h3>
              <p className="text-gray-600">
                Kami berkomitmen untuk menyediakan konten berkualitas tinggi yang telah diverifikasi oleh ahli
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tim Kami
            </h2>
            <p className="text-xl text-gray-600">
              Bertemu dengan orang-orang di balik EduLearn
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Team Member 1 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-bold text-gray-900">Budi Santoso</h3>
              <p className="text-blue-600 font-medium">CEO & Founder</p>
              <p className="text-gray-600 text-sm mt-2">
                Visioner di balik EduLearn dengan pengalaman 15 tahun di bidang edukasi
              </p>
            </div>

            {/* Team Member 2 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-bold text-gray-900">Siti Nurhaliza</h3>
              <p className="text-green-600 font-medium">Chief Technology Officer</p>
              <p className="text-gray-600 text-sm mt-2">
                Ahli teknologi yang memimpin pengembangan platform kami
              </p>
            </div>

            {/* Team Member 3 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-bold text-gray-900">Ahmad Rizki</h3>
              <p className="text-purple-600 font-medium">Head of Content</p>
              <p className="text-gray-600 text-sm mt-2">
                Memastikan setiap kursus memenuhi standar kualitas tertinggi
              </p>
            </div>

            {/* Team Member 4 */}
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full mx-auto mb-4"></div>
              <h3 className="text-lg font-bold text-gray-900">Dewi Lestari</h3>
              <p className="text-orange-600 font-medium">Head of Marketing</p>
              <p className="text-gray-600 text-sm mt-2">
                Menghubungkan EduLearn dengan jutaan pembelajar di Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Pencapaian Kami
            </h2>
            <p className="text-xl text-blue-100">
              Angka-angka yang membuktikan komitmen kami
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">10,000+</div>
              <div className="text-blue-100">Siswa Aktif</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
              <div className="text-blue-100">Kursus</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">100+</div>
              <div className="text-blue-100">Instruktur</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-blue-100">Kepuasan</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Bergabunglah dengan Kami
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Mulai perjalanan belajar Anda bersama ribuan siswa lainnya
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-lg">
            Daftar Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
