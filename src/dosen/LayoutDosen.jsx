import React, { useState } from "react";
import {
  // Menambahkan Link dan useLocation dari React Router
  Link,
  useLocation,
} from "react-router-dom";
import {
  Gauge,
  Users,
  Hash,
  BookOpenCheck,
  CalendarClock,
  Files,
  Clock,
  Star,
  Megaphone,
  Menu,
  X,
} from "lucide-react";

// --- 1. DATA MENU (PATH DISESUAIKAN DENGAN APP.JS) ---
const DosenMenuItems = [
  { title: "Dashboard", path: "/dosen/dashboard", icon: Gauge }, // Diubah dari /dashboard-dosen menjadi /dosen
  { title: "Absensi", path: "/dosen/absensi", icon: Clock },
  { title: "Jadwal Kuliah", path: "/dosen/jadwal", icon: CalendarClock },
  { title: "Materi Kuliah", path: "/dosen/materi", icon: Files },
  { title: "Mata Kuliah", path: "/dosen/matkul", icon: BookOpenCheck },
  { title: "Pengumuman", path: "/dosen/pengumuman", icon: Megaphone },
  { title: "Manajemen User", path: "/dosen/users", icon: Users },
  { title: "Batch Manajemen", path: "/dosen/batches", icon: Hash },
  { title: "Nilai", path: "/dosen/nilai", icon: Star },
];

// --- 2. SIDEBAR (WEB/DESKTOP) ---
const Sidebar = () => {
  const location = useLocation(); // Mendapatkan lokasi saat ini
  const activePath = location.pathname;

  return (
    <div className="hidden lg:flex flex-col w-64 bg-white border-r border-gray-100 shadow-xl fixed top-0 left-0 h-full p-4 z-20">
      {/* Logo/Header */}
      <div className="flex items-center p-3 mb-6 border-b border-blue-100">
        <BookOpenCheck className="w-8 h-8 mr-2 text-blue-600" />
        <span className="text-xl font-bold text-gray-800">Dosen Portal</span>
      </div>

      {/* Navigasi */}
      <nav className="flex-1 space-y-2 overflow-y-auto">
        {DosenMenuItems.map((item) => {
          const isActive = activePath === item.path;
          return (
            <Link
              key={item.path}
              to={item.path} // Menggunakan Link untuk navigasi
              className={`
                w-full flex items-center p-3 rounded-lg transition duration-200 
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                }
              `}
            >
              <item.icon className="w-5 h-5 mr-3" />
              <span className="font-medium text-sm">{item.title}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-400 text-center">v1.0.0 | KelasGunjo</p>
      </div>
    </div>
  );
};

// --- 3. MOBILE NAV (MOBILE) ---
const MobileNav = () => {
  const location = useLocation(); // Mendapatkan lokasi saat ini
  const activePath = location.pathname;

  // Hanya menampilkan 5 item yang paling penting di bar bawah untuk menghindari crowding
  const visibleItems = DosenMenuItems.filter((_, index) => index < 5);

  return (
    <nav className="fixed bottom-0 left-0 w-full lg:hidden bg-white border-t border-gray-200 shadow-2xl z-30">
      <div className="flex justify-around items-center h-16">
        {visibleItems.map((item) => {
          const isActive = activePath === item.path;
          return (
            <Link
              key={item.path}
              to={item.path} // Menggunakan Link untuk navigasi
              className={`
                flex flex-col items-center justify-center p-1 transition duration-200 
                ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500 hover:text-blue-600"
                }
              `}
            >
              <item.icon className="w-6 h-6" />
              {/* <span className="text-[10px] font-medium mt-0.5">{item.title}</span> */}
            </Link>
          );
        })}
        {/* Tombol menu untuk item sisanya */}
        <MobileMenuModal
          items={DosenMenuItems.slice(5)}
          activePath={activePath}
        />
      </div>
    </nav>
  );
};

// --- 3a. MOBILE MENU MODAL (untuk sisa menu di mobile) ---
const MobileMenuModal = ({ items, activePath }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Menggunakan useNavigate atau Link untuk navigasi, dan tutup modal
  const handleItemClick = () => {
    setIsOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="flex flex-col items-center justify-center p-1 text-gray-500 hover:text-blue-600 transition duration-200"
        aria-label="More Menu"
      >
        <Menu className="w-6 h-6" />
        {/* <span className="text-[10px] font-medium mt-0.5">Lainnya</span> */}
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity lg:hidden"
          onClick={() => setIsOpen(false)}
        >
          {/* Modal Content */}
          <div
            className="absolute bottom-0 left-0 w-full bg-white rounded-t-2xl shadow-2xl p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h3 className="text-lg font-bold text-gray-800">Menu Lainnya</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="grid grid-cols-3 gap-4">
              {items.map((item) => {
                const isActive = activePath === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path} // Menggunakan Link untuk navigasi
                    onClick={handleItemClick}
                    className={`
                      flex flex-col items-center p-3 rounded-xl transition duration-200 text-center
                      ${
                        isActive
                          ? "bg-blue-100 text-blue-700 font-semibold"
                          : "bg-gray-50 text-gray-700 hover:bg-gray-100"
                      }
                    `}
                  >
                    <item.icon className="w-6 h-6 mb-1" />
                    <span className="text-xs">{item.title}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="h-4"></div> {/* Spacer for bottom bar */}
          </div>
        </div>
      )}
    </>
  );
};

// --- 4. KOMPONEN UTAMA (LAYOUT WRAPPER) ---
const LayoutDosen = ({ children }) => {
  // Hapus semua state dan logika navigasi internal. Layout sekarang hanya merender apa yang diberikan Router.

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 1. Sidebar (Desktop) */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 lg:ml-64">
        {/* Header Mobile (Opsional) */}
        <header className="flex lg:hidden items-center justify-between p-4 bg-white shadow-md sticky top-0 z-10">
          <span className="text-xl font-bold text-gray-800">Dosen Portal</span>
        </header>

        {/* 3. Content - SELALU render children dari React Router */}
        <div className="min-h-full p-6 pb-20 lg:pb-6">
          {" "}
          {/* Menambah padding-bottom untuk mobile nav */}
          {children}
        </div>
      </div>

      {/* 4. Mobile Nav (Mobile) */}
      <MobileNav />
    </div>
  );
};

export default LayoutDosen;
