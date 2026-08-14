import React from "react";
// ⬅️ Import useLocation dari react-router-dom
import { useLocation } from "react-router-dom";
import {
  Home,
  Calendar,
  BookOpen,
  ClipboardCheck,
  Bell,
  // Hapus impor yang tidak digunakan
} from "lucide-react";

const MobileBottomNav = () => {
  // ⬅️ 1. Dapatkan objek lokasi (termasuk path) dari URL saat ini
  const location = useLocation();

  // --- Navigation Data: Dengan properti 'path' ---
  const navItems = [
    // ⬅️ Gunakan shortName untuk tampilan mobile
    { name: "Dashboard", icon: Home, path: "/dashboard", shortName: "Dashb." },
    {
      name: "Jadwal Kuliah",
      icon: Calendar,
      path: "/jadwal-kuliah",
      shortName: "Jadwal",
    },
    {
      name: "Materi Kuliah",
      icon: BookOpen,
      path: "/materi-kuliah",
      shortName: "Materi",
    },
    {
      name: "Nilai",
      icon: ClipboardCheck,
      path: "/nilai",
      shortName: "Nilai",
    },
    { name: "Pengumuman", icon: Bell, path: "/pengumuman", shortName: "Info" }, // Menggunakan 'Info' agar pendek
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
      <nav className="flex justify-around p-2">
        {navItems.slice(0, 5).map((item) => {
          // ⬅️ 2. Cek apakah path item sama dengan path saat ini
          const isActive = location.pathname === item.path;

          return (
            // Ganti <a> dengan <Link> dan gunakan 'to' untuk navigasi yang benar
            // ASUMSI: FILE INI DAPAT MENGIMPOR { Link } DARI REACT-ROUTER-DOM
            <a // ⬅️ Ganti dengan <Link to={item.path}> jika Anda menggunakan Link
              key={item.name}
              href={item.path}
              className={`
              flex flex-col items-center p-1 transition-colors duration-150 text-xs
              ${
                // ⬅️ 3. Gunakan variabel isActive untuk menentukan kelas CSS
                isActive
                  ? "text-blue-500 font-semibold" // Warna Aktif (Biru)
                  : "text-gray-500 hover:text-blue-600" // Warna Non-Aktif (Abu-abu)
              }
            `}
            >
              <item.icon className="w-7 h-7" />
              {/* <span>{item.shortName.split(" ")[0]}</span> */}
            </a>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileBottomNav;
