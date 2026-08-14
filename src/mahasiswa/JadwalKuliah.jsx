import React, { useState } from "react";
import { Clock, User, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";

// CATATAN: Pastikan Anda telah mengimpor AppHeader dari lokasi yang benar
import AppHeader from "./components/AppHeader";
import DesktopSidebar from "./components/DesktopSidebar";
import MobileBottomNav from "./components/MobileBottomNav";

// --- Data Jadwal (Tetap) ---
const scheduleData = [
  { date: "2025-10-03", name: "Struktur Data", absensi: "07:45 - 08:15" },
  { date: "2025-10-06", name: "Basis Data Lanjut", absensi: "12:45 - 13:15" },
  { date: "2025-10-10", name: "Pemrograman Web", absensi: "09:15 - 09:45" },
  { date: "2025-10-10", name: "Manajemen Proyek", absensi: "16:30 - 17:00" },
  { date: "2025-10-12", name: "Kecerdasan Buatan", absensi: "09:45 - 10:15" },
  // Tambahkan data bulan lain jika perlu untuk pengujian navigasi (misal November 2025)
  { date: "2025-11-05", name: "UI/UX Design", absensi: "10:00 - 10:30" },
];

// --- Util: Generate Grid Kalender Bulan (Tetap) ---
const generateCalendar = (year, month) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const totalDays = lastDay.getDate();

  const days = [];
  let week = [];

  for (let i = 0; i < firstDay.getDay(); i++) week.push(null);

  for (let d = 1; d <= totalDays; d++) {
    const date = new Date(year, month, d);
    week.push(date);
    if (week.length === 7) {
      days.push(week);
      week = [];
    }
  }
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    days.push(week);
  }
  return days;
};

// Array nama bulan untuk ditampilkan
const monthNames = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

// --- Komponen Utama Jadwal Kuliah dengan Layout Responsif ---
const JadwalKuliah = () => {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date(2025, 9, 1));

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const calendar = generateCalendar(year, month);

  // Fungsi navigasi
  const handlePrevMonth = () => {
    setCurrentDate(
      (prevDate) => new Date(prevDate.getFullYear(), prevDate.getMonth() - 1, 1)
    );
  };

  const handleNextMonth = () => {
    setCurrentDate(
      (prevDate) => new Date(prevDate.getFullYear(), prevDate.getMonth() + 1, 1)
    );
  };

  const getScheduleForDate = (date) => {
    if (!date) return [];
    const iso = date.toISOString().split("T")[0];
    return scheduleData.filter((item) => item.date === iso);
  };

  // ⬅️ Konten Navigasi Bulan (dipindahkan ke sini)
  const MonthNavigation = (
    <div className="flex justify-center items-center space-x-4">
      <button
        onClick={handlePrevMonth}
        className="p-2 rounded-full hover:bg-gray-200 transition duration-150 text-gray-600"
        aria-label="Bulan Sebelumnya"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
        {monthNames[month]} {year}
      </h1>

      <button
        onClick={handleNextMonth}
        className="p-2 rounded-full hover:bg-gray-200 transition duration-150 text-gray-600"
        aria-label="Bulan Berikutnya"
      >
        <ChevronRight className="w-6 h-6" />
      </button>
    </div>
  );
  // ➡️ Akhir Konten Navigasi Bulan

  return (
    <div className="flex bg-blue-50 min-h-screen">
      {/* 1. Desktop Sidebar */}
      <DesktopSidebar />

      {/* Spacer for desktop layout */}
      <div className="hidden lg:block w-56 shrink-0"></div>

      {/* 2. Main Content Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 relative">
        {/* Simplified Background Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <BookOpen className="absolute top-4 left-1/2 w-16 h-16 text-blue-300 transform -rotate-12" />
        </div>

        {/* ---------------------------------------------------- */}
        {/* GANTI STICKY HEADER WRAPPER LAMA DENGAN AppHeader */}
        {/* ---------------------------------------------------- */}
        <AppHeader isJadwalKuliah={true}>{MonthNavigation}</AppHeader>
        {/* ---------------------------------------------------- */}

        {/* Konten Kalender Utama */}
        <div className="space-y-6 relative z-10">
          <div className="max-w-7xl mx-auto">
            {/* Header Hari */}
            <div className="grid grid-cols-7 text-center font-semibold text-gray-700 text-xs sm:text-sm bg-white border rounded-t-lg overflow-hidden shadow-sm">
              {[
                "Minggu",
                "Senin",
                "Selasa",
                "Rabu",
                "Kamis",
                "Jumat",
                "Sabtu",
              ].map((h) => (
                <div
                  key={h}
                  className="py-3 border-b border-gray-200 border-r last:border-r-0"
                >
                  <span className="hidden sm:inline">{h}</span>
                  <span className="sm:hidden">{h.substring(0, 3)}</span>
                </div>
              ))}
            </div>

            {/* Grid Kalender */}
            <div className="rounded-b-lg border-x border-b border-gray-200 bg-white shadow-lg overflow-hidden">
              <div className="grid grid-cols-7">
                {calendar.map((week, wIndex) =>
                  week.map((date, dIndex) => {
                    // Penyesuaian pengecekan bulan, menggunakan state year dan month
                    const isCurrentMonth =
                      date &&
                      date.getMonth() === month &&
                      date.getFullYear() === year;

                    // Pengecekan Today tetap menggunakan new Date()
                    const isToday =
                      date &&
                      date.getDate() === today.getDate() &&
                      date.getMonth() === today.getMonth() &&
                      date.getFullYear() === today.getFullYear();

                    const schedules = getScheduleForDate(date);

                    return (
                      <div
                        key={`${wIndex}-${dIndex}`}
                        className={`
                          aspect-square min-h-[100px] sm:min-h-[120px] border-r border-b p-1 sm:p-2 text-xs sm:text-sm relative flex flex-col transition-colors duration-100
                          ${
                            !isCurrentMonth
                              ? "bg-gray-50 text-gray-400"
                              : "hover:bg-gray-100"
                          }
                          ${
                            isToday
                              ? "bg-blue-100 border-blue-400 font-semibold"
                              : "bg-white"
                          }
                          ${dIndex === 6 ? "border-r-0" : ""}
                        `}
                      >
                        {/* Nomor Tanggal */}
                        <div
                          className={`font-semibold mb-1 ${
                            isToday ? "text-blue-700" : "text-gray-700"
                          }`}
                        >
                          {date ? date.getDate() : ""}
                        </div>

                        {/* Isi Jadwal */}
                        {schedules.length > 0 ? (
                          <div className="space-y-1 overflow-y-auto mt-1">
                            {schedules.map((s, i) => (
                              <div
                                key={i}
                                className="bg-blue-50 border border-blue-200 rounded-md p-1 truncate"
                              >
                                <p className="font-medium text-gray-800 text-[11px] sm:text-xs leading-tight truncate">
                                  {s.name}
                                </p>
                                <p className="text-gray-600 flex items-center text-[10px] sm:text-[11px] leading-tight mt-0.5">
                                  <Clock className="w-2.5 h-2.5 mr-1 text-blue-500" />
                                  {s.absensi}
                                </p>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-gray-300 italic mt-auto text-center hidden sm:block">
                            -
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Mobile Bottom Navigation */}
      <MobileBottomNav />
    </div>
  );
};

export default JadwalKuliah;
