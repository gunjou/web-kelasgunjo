import React, { useState, useEffect } from "react";
import { User, BookOpen } from "lucide-react";
import ProfileMenuModal from "../modal/ProfileMenuModal";

const getFirstName = (fullName) => {
  if (!fullName) return "Pengguna";
  const parts = fullName.trim().split(/\s+/);
  return parts.length > 0 ? parts[0] : "Pengguna";
};

const AppHeader = ({ pageTitle, isJadwalKuliah = false, children }) => {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Render Judul Halaman secara opsional
  const renderTitle = () => {
    // ⬅️ PERBAIKAN: Jika isJadwalKuliah TRUE, tampilkan CHILDREN
    if (isJadwalKuliah) {
      return <main className="relative z-10 bg-blue-50 pb-6">{children}</main>;
    }

    // Jika pageTitle ada (untuk halaman standar seperti Materi, Nilai, Pengumuman)
    if (pageTitle) {
      return (
        <main className="relative z-10 bg-blue-50 pb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">
            {pageTitle}
          </h1>
        </main>
      );
    }

    // Jika tidak ada pageTitle (untuk Dashboard)
    return (
      <main className="relative z-10 bg-blue-50 pb-6 hidden lg:block"></main>
    );
  };

  return (
    // STICKY HEADER WRAPPER
    <div className="sticky top-0 z-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <BookOpen className="absolute top-4 left-1/2 w-16 h-16 text-blue-300 transform -rotate-12" />
      </div>

      {/* Responsive Header/Greeting */}
      <header className="flex justify-between items-center relative z-10 py-4 bg-blue-50">
        {/* Mobile Title/Menu Button */}
        <div className="lg:hidden flex items-center text-xl font-semibold text-gray-800">
          <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
          KelasGunjo
        </div>

        <p className="text-lg text-gray-700 ml-auto">
          Halo,{" "}
          <span className="font-semibold text-blue-600">
            {getFirstName(user.nama)}!
          </span>
        </p>

        {/* User Icon (Tombol) */}
        <button
          onClick={() => setIsModalOpen(!isModalOpen)}
          className="ml-4 p-2 rounded-full bg-blue-200 text-blue-700 hover:bg-blue-300 transition duration-150 relative z-30"
          aria-label="Menu Profil"
        >
          <User className="w-5 h-5" />
        </button>
      </header>

      {/* Modal Profil */}
      {isModalOpen && (
        <ProfileMenuModal
          onClose={() => setIsModalOpen(false)}
          className="top-16 right-4 md:right-6 lg:right-8"
          //   className="absolute right-4 top-16 md:right-6 lg:right-8 z-50"
        />
      )}

      {/* Judul Halaman atau Navigasi Bulan */}
      {renderTitle()}

      {/* ⬅️ Bagian ini dihapus karena sudah ditangani di renderTitle:
            {!pageTitle && !isJadwalKuliah && (
                <main className="relative z-10 bg-blue-50 pb-6 hidden lg:block"></main>
            )} */}
    </div>
  );
};

export default AppHeader;
