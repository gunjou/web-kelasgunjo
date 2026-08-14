import React from "react";
import {
  User,
  Bell,
  Clock,
  ExternalLink,
  Star,
  CheckCircle,
} from "lucide-react";

// CATATAN: Pastikan Anda mengganti path impor berikut
// dengan lokasi file yang benar di project Anda.
import DesktopSidebar from "./components/DesktopSidebar";
import MobileBottomNav from "./components/MobileBottomNav";
import AppHeader from "./components/AppHeader"; // ⬅️ Import AppHeader

// --- Data Contoh Pengumuman (Tetap) ---
const announcements = [
  {
    id: 1,
    title: "Jadwal Perubahan Ujian Akhir Semester (UAS) Genap",
    category: "Penting",
    date: "2025-10-18",
    status: "New", // New, Read
    link: "#",
    description:
      "Terdapat revisi jadwal untuk mata kuliah Basis Data Lanjut dan Struktur Data. Mohon cek detailnya.",
  },
  {
    id: 2,
    title: "Pendaftaran Workshop Kecerdasan Buatan (AI) Batch 2",
    category: "Info Umum",
    date: "2025-10-15",
    status: "Read",
    link: "#",
    description:
      "Workshop AI dibuka kembali. Pendaftaran ditutup tanggal 25 Oktober.",
  },
  {
    id: 3,
    title: "Libur Nasional Maulid Nabi Muhammad SAW",
    category: "Akademik",
    date: "2025-10-10",
    status: "Read",
    link: "#",
    description:
      "Kegiatan perkuliahan diliburkan pada tanggal 12 Oktober 2025.",
  },
  {
    id: 4,
    title: "Pengaktifan Akun Email Mahasiswa Baru",
    category: "Penting",
    date: "2025-09-28",
    status: "New",
    link: "#",
    description:
      "Semua mahasiswa baru wajib mengaktifkan akun email kampus paling lambat hari ini.",
  },
];

// --- Komponen Utama Pengumuman ---
const PengumumanMahasiswa = () => {
  // Fungsi utilitas untuk format tanggal
  const formatDate = (dateString) => {
    const options = { day: "numeric", month: "long", year: "numeric" };
    return new Date(dateString).toLocaleDateString("id-ID", options);
  };

  // Fungsi utilitas untuk kelas status (Tidak digunakan di sini, tapi dipertahankan)
  // const getStatusStyles = (status) => {
  //   if (status === "New") {
  //     return "bg-red-500";
  //   } else if (status === "Penting") {
  //     return "bg-yellow-500";
  //   }
  //   return "bg-gray-400";
  // };

  return (
    <div className="flex bg-blue-50 min-h-screen">
      {/* 1. Desktop Sidebar */}
      <DesktopSidebar />

      {/* Spacer */}
      <div className="hidden lg:block w-56 shrink-0"></div>

      {/* 2. Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 relative">
        {/* ⬅️ Gantikan seluruh STICKY HEADER WRAPPER dengan AppHeader */}
        <AppHeader pageTitle="Pusat Pengumuman" />

        {/* Konten Utama Daftar Pengumuman */}
        <div className="space-y-4 relative z-10 max-w-5xl mx-auto">
          {announcements.map((item) => (
            <div
              key={item.id}
              className={`
                bg-white rounded-xl shadow-md p-4 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center 
                transition-shadow duration-300 hover:shadow-lg
                ${
                  item.status === "New"
                    ? "border-l-4 border-red-500"
                    : "border-l-4 border-gray-200"
                }
              `}
            >
              {/* Kiri: Judul dan Detail */}
              <div className="flex-1 min-w-0 pr-4 space-y-1">
                <div className="flex items-center space-x-2 mb-1">
                  {/* Tag Status (NEW/PENTING) */}
                  {item.status === "New" && (
                    <span className="text-xs font-bold text-white bg-red-600 py-0.5 px-2 rounded-full flex items-center shadow-sm">
                      <Star className="w-3 h-3 mr-1 fill-white" /> BARU
                    </span>
                  )}
                  {item.category === "Penting" && item.status !== "New" && (
                    <span className="text-xs font-semibold text-yellow-800 bg-yellow-100 border border-yellow-300 py-0.5 px-2 rounded-full">
                      PENTING
                    </span>
                  )}

                  {/* Judul */}
                  <p
                    className={`text-lg font-semibold ${
                      item.status === "New" ? "text-gray-900" : "text-gray-700"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>

                {/* Deskripsi */}
                <p
                  className={`text-sm ${
                    item.status === "New" ? "text-gray-600" : "text-gray-500"
                  }`}
                >
                  {item.description}
                </p>

                {/* Tanggal */}
                <p className="text-xs text-gray-400 pt-1 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  Dipublikasikan: {formatDate(item.date)}
                </p>
              </div>

              {/* Kanan: Tombol Aksi & Status */}
              <div className="mt-3 sm:mt-0 flex flex-col items-end space-y-2">
                {/* Status Dibaca */}
                {item.status === "Read" && (
                  <span className="text-xs text-green-600 flex items-center">
                    <CheckCircle className="w-4 h-4 mr-1" /> Sudah Dibaca
                  </span>
                )}

                {/* Tombol Baca Detail */}
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto bg-blue-500 text-white font-medium py-2 px-4 text-sm rounded-lg flex items-center justify-center hover:bg-blue-600 transition duration-150 shadow-md"
                >
                  Lihat Detail
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </div>
          ))}

          {/* Jika tidak ada pengumuman */}
          {announcements.length === 0 && (
            <div className="text-center py-10 text-gray-500 bg-white rounded-xl shadow-md">
              <Bell className="w-8 h-8 mx-auto mb-3" />
              <p className="font-medium">Tidak ada pengumuman baru saat ini.</p>
            </div>
          )}
        </div>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default PengumumanMahasiswa;
