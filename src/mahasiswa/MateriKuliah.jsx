import React from "react";
import { User, BookOpen, Download, FileText, Clock } from "lucide-react";

// CATATAN: Pastikan Anda mengganti path impor berikut
// dengan lokasi file yang benar di project Anda.
import DesktopSidebar from "./components/DesktopSidebar";
import MobileBottomNav from "./components/MobileBottomNav";
import AppHeader from "./components/AppHeader";

// --- Data Contoh Materi Kuliah ---
const courses = [
  {
    id: 1,
    name: "Struktur Data",
    lecturer: "Dr. Budi Santoso",
    lastUpdate: "2 hari lalu",
    modules: [
      {
        id: "1.1",
        title: "Pendahuluan & Konsep Array",
        status: "Downloaded",
        type: "PDF",
      },
      {
        id: "1.2",
        title: "Linked List (Singly)",
        status: "New",
        type: "Video",
      },
      {
        id: "1.3",
        title: "Stack dan Queue",
        status: "Not Downloaded",
        type: "PDF",
      },
    ],
  },
  {
    id: 2,
    name: "Pemrograman Web Lanjut",
    lecturer: "Ibu Citra Dewi, M.Kom",
    lastUpdate: "1 minggu lalu",
    modules: [
      { id: "2.1", title: "React Hooks dan State", status: "New", type: "PDF" },
      {
        id: "2.2",
        title: "Routing dengan React Router",
        status: "Not Downloaded",
        type: "PPT",
      },
    ],
  },
  {
    id: 3,
    name: "Kecerdasan Buatan",
    lecturer: "Prof. Agung Pratama",
    lastUpdate: "1 bulan lalu",
    modules: [
      {
        id: "3.1",
        title: "Konsep Dasar AI",
        status: "Downloaded",
        type: "Video",
      },
    ],
  },
];

// --- Komponen Utama Materi Kuliah ---
const MateriKuliah = () => {
  // Fungsi utilitas untuk menentukan kelas berdasarkan status unduhan
  const getStatusClasses = (status) => {
    switch (status) {
      case "Downloaded":
        return "bg-green-100 text-green-700 border-green-300";
      case "New":
        return "bg-red-100 text-red-700 border-red-300 animate-pulse";
      case "Not Downloaded":
      default:
        return "bg-gray-100 text-gray-500 border-gray-300";
    }
  };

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
          <BookOpen className="absolute top-4 left-1/2 w-16 h-16 text-blue-300 transform -rotate-12" />
        </div>

        {/* ---------------------------------------------------- */}
        {/* ⬅️ Gantikan seluruh STICKY HEADER WRAPPER dengan AppHeader */}
        <AppHeader pageTitle="Materi Kuliah" />
        {/* ---------------------------------------------------- */}

        {/* Konten Utama Daftar Materi */}
        <div className="space-y-8 relative z-10 max-w-7xl mx-auto">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-xl shadow-lg border-t-4 border-blue-500 overflow-hidden"
            >
              {/* Header Mata Kuliah */}
              <div className="p-4 sm:p-6 bg-blue-50/70 border-b border-gray-200">
                <h2 className="text-xl sm:text-2xl font-bold text-gray-800 flex items-center">
                  <BookOpen className="w-6 h-6 mr-3 text-blue-500" />
                  {course.name}
                </h2>
                <p className="text-sm text-gray-600 mt-1 ml-9">
                  Dosen: {course.lecturer}
                </p>
                <p className="text-xs text-gray-400 mt-1 ml-9 flex items-center">
                  <Clock className="w-3 h-3 mr-1" />
                  Diperbarui: {course.lastUpdate}
                </p>
              </div>

              {/* Daftar Modul */}
              <div className="divide-y divide-gray-100">
                {course.modules.map((module) => (
                  <div
                    key={module.id}
                    className="p-4 sm:px-6 flex justify-between items-center transition-colors hover:bg-gray-50"
                  >
                    {/* Judul & Tipe */}
                    <div className="flex-1 min-w-0 pr-4">
                      <p className="font-medium text-gray-800 truncate">
                        {module.id} - {module.title}
                      </p>
                      <span className="text-xs text-blue-500 font-medium bg-blue-50 py-0.5 px-2 rounded-full mt-1 inline-block">
                        {module.type}
                      </span>
                    </div>

                    {/* Status & Tombol Aksi */}
                    <div className="flex items-center space-x-3 sm:space-x-5">
                      {/* Status Tag */}
                      <span
                        className={`
                        text-xs font-semibold py-1 px-3 rounded-full hidden md:inline-block
                        ${getStatusClasses(module.status)}
                      `}
                      >
                        {module.status === "New" ? "BARU!" : module.status}
                      </span>

                      {/* Tombol Unduh/Lihat */}
                      <button
                        className={`p-2 rounded-full transition-colors duration-150 shadow-md
                          ${
                            module.status === "Downloaded"
                              ? "bg-gray-300 text-gray-700"
                              : "bg-blue-500 text-white hover:bg-blue-600"
                          }
                        `}
                        disabled={module.status === "Downloaded"}
                        aria-label={
                          module.status === "Downloaded"
                            ? "Materi Sudah Diunduh"
                            : "Unduh Materi"
                        }
                      >
                        {module.status === "Downloaded" ? (
                          <FileText className="w-5 h-5" />
                        ) : (
                          <Download className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default MateriKuliah;
