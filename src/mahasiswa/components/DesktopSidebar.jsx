import React from "react";
// ⬅️ Import useLocation (dan Link jika Anda menggunakan React Router)
import { useLocation } from "react-router-dom";
// Jika Anda menggunakan Link, pastikan import berikut aktif:
// import { Link, useLocation } from "react-router-dom";

import {
  Home,
  Calendar,
  BookOpen,
  ClipboardCheck,
  Bell,
  // Hapus impor yang tidak digunakan
} from "lucide-react";

const DesktopSidebar = () => {
  // ⬅️ 1. Dapatkan objek lokasi (path) dari URL saat ini
  const location = useLocation();

  // --- Navigation Data: Ditambahkan properti 'path' ---
  const navItems = [
    // Menetapkan path sesuai dengan struktur routing Anda
    { name: "Dashboard", icon: Home, path: "/dashboard" },
    { name: "Jadwal Kuliah", icon: Calendar, path: "/jadwal-kuliah" },
    { name: "Materi Kuliah", icon: BookOpen, path: "/materi-kuliah" },
    { name: "Nilai", icon: ClipboardCheck, path: "/nilai" },
    { name: "Pengumuman", icon: Bell, path: "/pengumuman" },
  ];

  return (
    // Hidden on small screens (md) and displayed/fixed on large screens (lg)
    <div className="hidden lg:block w-56 bg-white border-r border-gray-200 p-4 h-full fixed shadow-xl z-30">
      <div className="flex items-center text-2xl font-bold text-blue-600 mb-8">
        <BookOpen className="w-6 h-6 mr-2" /> {/* Menambahkan ikon */}
        KelasGunjo
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          // ⬅️ 2. Cek apakah path item sama dengan path saat ini
          const isActive = location.pathname === item.path;

          return (
            // ⬅️ 3. Menggunakan <a> dengan href=item.path (Ganti dengan <Link to={item.path}> jika menggunakan Link)
            <a
              key={item.name}
              href={item.path}
              className={`
                  flex items-center p-3 rounded-lg transition-colors duration-150
                  ${
                    // ⬅️ 4. Tentukan kelas berdasarkan isActive
                    isActive
                      ? "bg-blue-500 text-white shadow-lg shadow-blue-500/30"
                      : "text-gray-600 hover:bg-blue-100 hover:text-blue-700"
                  }
                `}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="text-sm font-medium">{item.name}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
};

export default DesktopSidebar;
