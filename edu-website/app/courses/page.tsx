"use client";

import Link from "next/link";
import { useState } from "react";

const courses = [
  {
    id: 1,
    title: "Web Development Lengkap",
    category: "Pemrograman",
    level: "Pemula",
    price: "Rp 299.000",
    duration: "40 jam",
    students: "2,500+",
    rating: "4.8",
    description: "Pelajari HTML, CSS, JavaScript, dan framework modern untuk menjadi web developer profesional",
    color: "blue",
  },
  {
    id: 2,
    title: "UI/UX Design Mastery",
    category: "Desain",
    level: "Menengah",
    price: "Rp 349.000",
    duration: "35 jam",
    students: "1,800+",
    rating: "4.9",
    description: "Kuasai prinsip desain antarmuka dan pengalaman pengguna untuk menciptakan produk digital yang menarik",
    color: "green",
  },
  {
    id: 3,
    title: "Python untuk Data Science",
    category: "Data Science",
    level: "Menengah",
    price: "Rp 399.000",
    duration: "50 jam",
    students: "3,200+",
    rating: "4.7",
    description: "Pelajari analisis data, machine learning, dan visualisasi data menggunakan Python",
    color: "purple",
  },
  {
    id: 4,
    title: "Mobile App Development",
    category: "Pemrograman",
    level: "Menengah",
    price: "Rp 449.000",
    duration: "45 jam",
    students: "1,500+",
    rating: "4.8",
    description: "Bangun aplikasi mobile native dan cross-platform dengan React Native dan Flutter",
    color: "blue",
  },
  {
    id: 5,
    title: "Digital Marketing Strategy",
    category: "Bisnis",
    level: "Pemula",
    price: "Rp 249.000",
    duration: "30 jam",
    students: "2,100+",
    rating: "4.6",
    description: "Pelajari strategi pemasaran digital modern untuk meningkatkan bisnis online Anda",
    color: "orange",
  },
  {
    id: 6,
    title: "Graphic Design Fundamentals",
    category: "Desain",
    level: "Pemula",
    price: "Rp 279.000",
    duration: "32 jam",
    students: "1,900+",
    rating: "4.7",
    description: "Kuasai dasar-dasar desain grafis dan tools profesional seperti Adobe Creative Suite",
    color: "green",
  },
  {
    id: 7,
    title: "Machine Learning A-Z",
    category: "Data Science",
    level: "Lanjutan",
    price: "Rp 499.000",
    duration: "60 jam",
    students: "2,800+",
    rating: "4.9",
    description: "Pelajari algoritma machine learning dari dasar hingga implementasi proyek nyata",
    color: "purple",
  },
  {
    id: 8,
    title: "Business English",
    category: "Bahasa",
    level: "Menengah",
    price: "Rp 199.000",
    duration: "25 jam",
    students: "1,600+",
    rating: "4.5",
    description: "Tingkatkan kemampuan bahasa Inggris untuk komunikasi bisnis profesional",
    color: "red",
  },
  {
    id: 9,
    title: "Cloud Computing AWS",
    category: "Pemrograman",
    level: "Lanjutan",
    price: "Rp 549.000",
    duration: "55 jam",
    students: "1,200+",
    rating: "4.8",
    description: "Pelajari layanan AWS dan arsitektur cloud untuk membangun aplikasi scalable",
    color: "blue",
  },
];

const categories = ["Semua", "Pemrograman", "Desain", "Data Science", "Bisnis", "Bahasa"];
const levels = ["Semua Level", "Pemula", "Menengah", "Lanjutan"];

export default function CoursesPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedLevel, setSelectedLevel] = useState("Semua Level");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = selectedCategory === "Semua" || course.category === selectedCategory;
    const matchesLevel = selectedLevel === "Semua Level" || course.level === selectedLevel;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesLevel && matchesSearch;
  });

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; hover: string } } = {
      blue: { bg: "from-blue-400 to-blue-600", text: "text-blue-600", hover: "hover:bg-blue-700" },
      green: { bg: "from-green-400 to-green-600", text: "text-green-600", hover: "hover:bg-green-700" },
      purple: { bg: "from-purple-400 to-purple-600", text: "text-purple-600", hover: "hover:bg-purple-700" },
      orange: { bg: "from-orange-400 to-orange-600", text: "text-orange-600", hover: "hover:bg-orange-700" },
      red: { bg: "from-red-400 to-red-600", text: "text-red-600", hover: "hover:bg-red-700" },
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Jelajahi Kursus</h1>
          <p className="text-xl text-blue-100">
            Temukan kursus yang tepat untuk meningkatkan keterampilan Anda
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Search and Filters */}
        <div className="mb-8">
          {/* Search Bar */}
          <div className="mb-6">
            <input
              type="text"
              placeholder="Cari kursus..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Filter */}
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Kategori</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Level Filter */}
          <div>
            <h3 className="text-sm font-semibold text-gray-700 mb-2">Tingkat Kesulitan</h3>
            <div className="flex flex-wrap gap-2">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedLevel === level
                      ? "bg-blue-600 text-white"
                      : "bg-white text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Menampilkan <span className="font-semibold">{filteredCourses.length}</span> kursus
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const colorClasses = getColorClasses(course.color);
            return (
              <div
                key={course.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className={`h-48 bg-gradient-to-br ${colorClasses.bg}`}></div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-semibold ${colorClasses.text}`}>
                      {course.category.toUpperCase()}
                    </span>
                    <span className="text-sm text-gray-500">{course.level}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{course.description}</p>
                  
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-500">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                      </svg>
                      {course.students}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {course.rating}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className={`text-2xl font-bold ${colorClasses.text}`}>{course.price}</div>
                    <button className={`bg-${course.color}-600 text-white px-4 py-2 rounded-lg ${colorClasses.hover} transition-colors`}>
                      Lihat Detail
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Tidak ada kursus yang sesuai dengan filter Anda</p>
          </div>
        )}
      </div>
    </div>
  );
}
