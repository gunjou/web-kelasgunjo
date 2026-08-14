import React from "react";
import {
  Users,
  BookOpenCheck,
  CalendarClock,
  Files,
  Clock,
  ClipboardCheck,
  Gauge, // Icon utama untuk dashboard
  ChevronRight,
  User,
  Hash,
  Star,
} from "lucide-react";

// --- MOCK DATA ---
// Data ini tetap menjadi contoh statis
const mockData = {
  stats: [
    { name: "Mahasiswa Aktif", value: 452, icon: Users, color: "blue" },
    { name: "Matkul Aktif", value: 12, icon: BookOpenCheck, color: "green" },
    { name: "Absensi Aktif", value: 3, icon: Clock, color: "red" },
    {
      name: "Nilai Baru Input",
      value: 15,
      icon: ClipboardCheck,
      color: "purple",
    },
  ],
  schedule: [
    { time: "08:00 - 09:30", course: "Pemrograman Web Lanjut", room: "B-201" },
    { time: "10:00 - 11:30", course: "Sistem Basis Data", room: "A-105" },
    { time: "14:00 - 15:30", course: "Jaringan Komputer", room: "C-305" },
  ],
  materials: [
    {
      title: "React Hooks Lifecycle",
      course: "Pemrograman Web Lanjut",
      date: "22 Okt",
    },
    {
      title: "Query Optimization",
      course: "Sistem Basis Data",
      date: "21 Okt",
    },
    {
      title: "Dasar-dasar Firewall",
      course: "Jaringan Komputer",
      date: "20 Okt",
    },
  ],
  grades: [
    {
      student: "Bagus Setiawan",
      course: "Struktur Data",
      grade: "A-",
      date: "23 Okt",
    },
    {
      student: "Dina Amelia",
      course: "Statistika",
      grade: "B+",
      date: "23 Okt",
    },
    {
      student: "Risa Putri",
      course: "Pemrograman Web",
      grade: "A",
      date: "22 Okt",
    },
  ],
  activeSessions: [
    {
      course: "Kalkulus I",
      time: "Berakhir dlm 10 menit",
      status: "Aktif",
      id: "KI-101",
    },
    {
      course: "Etika Profesi",
      time: "Berakhir dlm 45 menit",
      status: "Aktif",
      id: "EP-205",
    },
  ],
};

// --- INFO CARD COMPONENT ---
const InfoCard = ({ name, value, icon: Icon, color }) => {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    red: "bg-red-100 text-red-600",
    purple: "bg-purple-100 text-purple-600",
  };

  return (
    <div className="bg-white p-4 sm:p-5 rounded-xl shadow-lg border border-gray-100 transition duration-300 hover:shadow-xl hover:scale-[1.02]">
      <div className={`p-3 rounded-lg ${colorMap[color]} inline-block mb-3`}>
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-gray-800">{value}</p>
      <p className="text-xs sm:text-sm font-medium text-gray-500 mt-1">
        {name}
      </p>
    </div>
  );
};

// --- ACTIVITY CARD COMPONENT ---
const ActivityCard = ({ title, icon: Icon, children }) => (
  <div className="bg-white p-5 sm:p-6 rounded-xl shadow-lg border border-gray-100 h-full">
    <div className="flex items-center justify-between mb-4 border-b pb-3">
      <h2 className="text-base sm:text-lg font-semibold text-gray-800 flex items-center">
        <Icon className="w-5 h-5 mr-2 text-blue-600" />
        {title}
      </h2>
      <a
        href="#"
        className="text-xs sm:text-sm text-blue-500 hover:text-blue-700 flex items-center"
      >
        Lihat Semua
        <ChevronRight className="w-4 h-4 ml-1" />
      </a>
    </div>
    {children}
  </div>
);

// --- MAIN COMPONENT ---
const DashboardDosen = () => {
  // Ambil nama pengguna dari localStorage
  const userName = JSON.parse(localStorage.getItem("user"))?.name || "Dosen";
  const firstName = userName.trim().split(/\s+/)[0];

  return (
    // PERUBAHAN UTAMA: Menghapus 'min-h-screen'
    <div className="p-4 sm:p-6 lg:p-8 bg-gray-50">
      {/* HEADER SECTION (Sapaan) */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center">
          <Gauge className="w-6 sm:w-8 h-6 sm:h-8 mr-3 text-blue-600" />
          Halo, {firstName}!
        </h1>
        {/* <div className="text-gray-500 text-sm hidden sm:block">
          Dashboard Dosen
        </div> */}
      </div>

      {/* 1. RINGKASAN STATISTIK (4 CARDS) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
        {mockData.stats.map((stat, index) => (
          <InfoCard key={index} {...stat} />
        ))}
      </div>

      {/* 2. AKTIVITAS HARI INI (ROW 2: Jadwal & Materi) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-8">
        {/* Jadwal Kuliah Hari Ini */}
        <ActivityCard title="Jadwal Kuliah Hari Ini" icon={CalendarClock}>
          {mockData.schedule.length > 0 ? (
            <ul className="space-y-4">
              {mockData.schedule.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500"
                >
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-800">
                      {item.course}
                    </p>
                    <p className="text-xs text-gray-600 mt-0.5">{item.time}</p>
                  </div>
                  <span className="text-xs font-medium bg-blue-200 text-blue-800 px-2 py-1 rounded-full">
                    {item.room}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center py-4 text-sm">
              Tidak ada jadwal kuliah hari ini.
            </p>
          )}
        </ActivityCard>

        {/* Materi Terbaru */}
        <ActivityCard title="Materi Terbaru Diunggah" icon={Files}>
          <ul className="space-y-3">
            {mockData.materials.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between p-3 border-b hover:bg-gray-50 rounded-md transition duration-150"
              >
                <div className="flex items-center">
                  <BookOpenCheck className="w-5 h-5 mr-3 text-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500">{item.course}</p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{item.date}</span>
              </li>
            ))}
          </ul>
        </ActivityCard>
      </div>

      {/* 3. REKAP DATA (ROW 3: Absensi & Nilai) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Sesi Absensi yang Sedang Aktif */}
        <ActivityCard title="Sesi Absensi Aktif" icon={Clock}>
          {mockData.activeSessions.length > 0 ? (
            <ul className="space-y-3">
              {mockData.activeSessions.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg"
                >
                  <div className="flex items-center">
                    <Hash className="w-5 h-5 mr-3 text-yellow-600" />
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {item.course}
                      </p>
                      <p className="text-xs text-gray-600">{item.time}</p>
                    </div>
                  </div>
                  <span className="text-xs font-medium bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 text-center py-4 text-sm">
              Tidak ada sesi absensi yang sedang aktif.
            </p>
          )}
        </ActivityCard>

        {/* Nilai yang Baru Diinput */}
        <ActivityCard title="Nilai Baru Diinput" icon={Star}>
          <ul className="space-y-3">
            {mockData.grades.map((item, index) => (
              <li
                key={index}
                className="flex items-center justify-between p-3 border-b hover:bg-gray-50 rounded-md transition duration-150"
              >
                <div className="flex items-center">
                  <User className="w-5 h-5 mr-3 text-purple-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {item.student} -{" "}
                      <span className="text-gray-500 font-normal">
                        {item.course}
                      </span>
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-base text-purple-600">
                    {item.grade}
                  </span>
                  <p className="text-xs text-gray-400">{item.date}</p>
                </div>
              </li>
            ))}
          </ul>
        </ActivityCard>
      </div>
    </div>
  );
};

export default DashboardDosen;
