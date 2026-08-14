import React, { useState } from "react";
import {
  Home,
  Calendar,
  BookOpen,
  ClipboardCheck,
  Bell,
  Clock,
  User,
  CheckCircle,
  Trophy,
  // Hapus impor Menu karena tidak digunakan
} from "lucide-react";

// import Sidebar from "./components/Sidebar";
import DesktopSidebar from "./components/DesktopSidebar";
import MobileBottomNav from "./components/MobileBottomNav";
import ProfileMenuModal from "./modal/ProfileMenuModal";
import AppHeader from "./components/AppHeader";

const DashboardMahasiswa = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    // Main container. Use min-h-screen to ensure content takes full height
    <div className="flex bg-blue-50 min-h-screen">
      {/* 1. Desktop Sidebar */}
      <DesktopSidebar />

      {/* Spacer for desktop layout: Pushes main content over */}
      <div className="hidden lg:block w-56 shrink-0"></div>

      {/* 2. Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 relative">
        {" "}
        {/* pb-20 to account for mobile bottom nav */}
        {/* Simplified Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <BookOpen className="absolute top-4 left-1/2 w-16 h-16 text-blue-300 transform -rotate-12" />
        </div>
        {/* ⬅️ Gantikan seluruh STICKY HEADER WRAPPER dengan AppHeader */}
        <AppHeader pageTitle="Dashboard" />
        {/* ---------------------------------------------------- */}
        {/* Dashboard Cards Content (Dimulai setelah Sticky Header) */}
        <div className="space-y-6 relative z-10">
          {/* --- A. Attendance/Absensi Card (Large Box) --- */}
          <div className="bg-white rounded-xl shadow-lg p-5 flex flex-col xl:flex-row justify-between items-start border-t-4 border-yellow-500">
            <div className="flex-1 pr-6 mb-4 xl:mb-0">
              <h2 className="text-xl font-bold text-gray-800 mb-4">
                Absensi Sedang Dibuka!
              </h2>

              <div className="mb-4">
                <p className="text-sm text-gray-500">Sisa Waktu Absen:</p>
                <div className="text-4xl font-extrabold text-yellow-600 flex items-center">
                  <Clock className="w-7 h-7 mr-2" />
                  <span>01:25:30</span>
                </div>
              </div>

              <button className="w-full sm:w-auto bg-blue-500 text-white font-medium py-2 px-8 rounded-lg shadow-md hover:bg-blue-600 transition duration-150">
                ABSEN SEKARANG
              </button>
            </div>

            <div className="w-full xl:w-60 bg-yellow-50 p-4 rounded-lg border border-yellow-200 mt-4 xl:mt-0">
              <div className="flex justify-end w-full mb-3">
                <BookOpen className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-lg font-semibold text-gray-700">
                Struktur Data
              </p>
              <p className="text-sm text-gray-600">Jumat, 27 Okt</p>
              <p className="text-sm text-gray-600 mb-3">Ruang 305</p>
              <p className="text-xs text-gray-500 italic">
                (Jadwal Pengganti dari Hari Senin)
              </p>
            </div>
          </div>

          {/* --- B. Your Next Courses Section (3 Small Cards) --- */}
          <div>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">
              Kuliah Anda Berikuttnya
            </h3>

            {/* Cards use a single column on mobile, and 3 columns on larger screens */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {/* Card 1: New Material */}
              <div className="bg-white rounded-xl shadow-md p-6 text-center flex flex-col items-center">
                <BookOpen className="w-8 h-8 text-blue-500 mb-3" />
                <p className="font-semibold text-gray-800">Materi Baru</p>
                <p className="text-sm text-gray-500 mb-4">3 Materi Baru</p>
                <button className="w-full text-blue-500 border border-blue-500 py-1 px-4 text-sm rounded-full hover:bg-blue-50 transition duration-150">
                  Lihat Detail
                </button>
              </div>

              {/* Card 2: Attendance Status */}
              <div className="bg-white rounded-xl shadow-md p-6 text-center flex flex-col items-center">
                <CheckCircle className="w-8 h-8 text-green-500 mb-3" />
                <p className="font-semibold text-gray-800">Status Absensi</p>
                <p className="text-sm text-gray-500 mb-4">Kehadiran: 85%</p>
                <button className="w-full text-blue-500 border border-blue-500 py-1 px-4 text-sm rounded-full hover:bg-blue-50 transition duration-150">
                  Lihat Detail
                </button>
              </div>

              {/* Card 3: Latest Grade */}
              <div className="bg-white rounded-xl shadow-md p-6 text-center flex flex-col items-center">
                <Trophy className="w-8 h-8 text-yellow-500 mb-3" />
                <p className="font-semibold text-gray-800">Nilai Terbaru</p>
                <p className="text-sm text-gray-500 mb-4">
                  Rata-rata Nilai: A-
                </p>
                <button className="w-full text-blue-500 border border-blue-500 py-1 px-4 text-sm rounded-full hover:bg-blue-50 transition duration-150">
                  Lihat Detail
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileBottomNav />

      {/* ⬅️ Komponen Modal: Tampilkan jika isModalOpen TRUE */}
      {isModalOpen && (
        <ProfileMenuModal
          onClose={() => setIsModalOpen(false)}
          // Kita perlu posisi modal relatif terhadap tombol User
          className="absolute right-4 top-16 md:right-6 lg:right-8 z-50"
        />
      )}
    </div>
  );
};

export default DashboardMahasiswa;
