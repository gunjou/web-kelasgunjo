import React from "react";
import { User, BookOpen, ClipboardCheck, Award, BarChart2 } from "lucide-react";

// CATATAN: Pastikan Anda mengganti path impor berikut
// dengan lokasi file yang benar di project Anda.
import DesktopSidebar from "./components/DesktopSidebar";
import MobileBottomNav from "./components/MobileBottomNav";
import AppHeader from "./components/AppHeader";

// --- Data Contoh Nilai & Absensi ---
const gradeSummary = [
  {
    course: "Struktur Data",
    sks: 3,
    attendance: 85,
    assignment: 88,
    midterm: 75,
    final: 90,
    finalGrade: "A-",
    gpa: 3.7,
  },
  {
    course: "Pemrograman Web Lanjut",
    sks: 4,
    attendance: 95,
    assignment: 92,
    midterm: 88,
    final: 95,
    finalGrade: "A",
    gpa: 4.0,
  },
  {
    course: "Basis Data Lanjut",
    sks: 3,
    attendance: 78,
    assignment: 70,
    midterm: 80,
    final: 75,
    finalGrade: "B",
    gpa: 3.0,
  },
  {
    course: "Kecerdasan Buatan",
    sks: 3,
    attendance: 90,
    assignment: 85,
    midterm: 90,
    final: 85,
    finalGrade: "A-",
    gpa: 3.7,
  },
];

// --- Komponen Utama Nilai Mahasiswa ---
const NilaiMahasiswa = () => {
  // Hitung IP Kumulatif (IPK) dan Total SKS
  const totalSKS = gradeSummary.reduce((sum, item) => sum + item.sks, 0);
  const totalWeightedGPA = gradeSummary.reduce(
    (sum, item) => sum + item.gpa * item.sks,
    0
  );
  const gpa = totalSKS > 0 ? (totalWeightedGPA / totalSKS).toFixed(2) : "0.00";

  return (
    // Main container. Menggunakan flex dan min-h-screen untuk layout penuh
    <div className="flex bg-blue-50 min-h-screen">
      {/* 1. Desktop Sidebar */}
      <DesktopSidebar />

      {/* Spacer for desktop layout: Mendorong konten agar tidak tertutup sidebar */}
      <div className="hidden lg:block w-56 shrink-0"></div>

      {/* 2. Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 relative">
        {/* Simplified Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <ClipboardCheck className="absolute top-4 left-1/2 w-16 h-16 text-blue-300 transform -rotate-12" />
        </div>

        {/* ---------------------------------------------------- */}
        {/* ⬅️ Gantikan seluruh STICKY HEADER WRAPPER dengan AppHeader */}
        <AppHeader pageTitle="Nilai Mahasiswa" />
        {/* ---------------------------------------------------- */}

        {/* Konten Utama Nilai */}
        <div className="space-y-6 relative z-10 max-w-7xl mx-auto">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1: IPK */}
            <div className="bg-white rounded-xl shadow-lg p-5 flex items-center space-x-4 border-l-4 border-blue-500">
              <Award className="w-8 h-8 text-blue-500 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  IP Kumulatif (IPK)
                </p>
                <p className="text-3xl font-bold text-gray-800">{gpa}</p>
              </div>
            </div>

            {/* Card 2: Total SKS */}
            <div className="bg-white rounded-xl shadow-lg p-5 flex items-center space-x-4 border-l-4 border-green-500">
              <BookOpen className="w-8 h-8 text-green-500 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Total SKS Semester
                </p>
                <p className="text-3xl font-bold text-gray-800">{totalSKS}</p>
              </div>
            </div>

            {/* Card 3: Rata-rata Absensi */}
            <div className="bg-white rounded-xl shadow-lg p-5 flex items-center space-x-4 border-l-4 border-yellow-500">
              <ClipboardCheck className="w-8 h-8 text-yellow-500 shrink-0" />
              <div>
                <p className="text-sm font-medium text-gray-500">
                  Rata-rata Absensi
                </p>
                <p className="text-3xl font-bold text-gray-800">
                  {Math.round(
                    gradeSummary.reduce(
                      (sum, item) => sum + item.attendance,
                      0
                    ) / gradeSummary.length
                  ) || 0}
                  %
                </p>
              </div>
            </div>
          </div>

          {/* Grade Table */}
          <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
            <h3 className="text-xl font-semibold text-gray-800 p-4 sm:p-6 border-b flex items-center">
              <BarChart2 className="w-5 h-5 mr-2 text-red-500" />
              Detail Nilai Per Mata Kuliah
            </h3>
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[200px]">
                    Mata Kuliah (SKS)
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Absensi
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tugas
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    UTS
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    UAS
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[80px]">
                    Nilai Akhir
                  </th>
                  <th className="px-3 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[60px]">
                    GPA
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {gradeSummary.map((item, index) => (
                  <tr
                    key={index}
                    className="hover:bg-blue-50 transition-colors"
                  >
                    <td className="px-3 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.course}{" "}
                      <span className="text-gray-500 text-xs">
                        ({item.sks} SKS)
                      </span>
                    </td>
                    <td
                      className={`px-3 py-4 whitespace-nowrap text-sm text-center font-medium ${
                        item.attendance < 80 ? "text-red-500" : "text-green-600"
                      }`}
                    >
                      {item.attendance}%
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center text-gray-700">
                      {item.assignment}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center text-gray-700">
                      {item.midterm}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center text-gray-700">
                      {item.final}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center font-bold text-blue-600">
                      {item.finalGrade}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap text-sm text-center font-bold text-gray-800">
                      {item.gpa.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default NilaiMahasiswa;
