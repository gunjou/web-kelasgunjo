import React, { useState, useEffect } from "react";
// ⬅️ Import ReactDOM
import ReactDOM from "react-dom";
import { User, LogOut, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";

// Modal ini menerima prop onClose (untuk menutupnya) dan className (untuk penentuan posisi)
const ProfileMenuModal = ({ onClose, className }) => {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const navigate = useNavigate();

  // ... (handleProfileEdit dan handleLogout tetap sama) ...
  const handleProfileEdit = () => {
    alert("Navigasi ke halaman Edit Profil...");
    onClose();
  };

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar?")) {
      localStorage.clear();
      onClose();
      navigate("/login");
    }
  };

  // ⬅️ Konten Modal (dipisahkan untuk digunakan di Portal)
  const modalContent = (
    <>
      {/* 1. OVERLAY (Z-INDEX 40) - Fixed relative to the viewport */}
      <div
        // NOTE: Z-index 40-50 sangat tinggi, memastikan modal di atas semua konten
        className="fixed inset-0 z-40"
        onClick={onClose}
        style={{ background: "transparent" }}
      />

      {/* 2. MODAL MENU ITU SENDIRI (Z-INDEX 50) */}
      <div
        className={`
                  ${className} 
                  bg-white rounded-xl shadow-2xl overflow-hidden 
                  w-56 border border-gray-100 transform origin-top-right 
                  transition-all duration-200 ease-out
                  // NOTE: Hapus 'relative' dan gunakan 'fixed' di sini
                  fixed z-50 // ⬅️ fixed agar posisi relatif terhadap viewport
              `}
      >
        {/* Header Profil Sederhana */}
        <div className="p-4 border-b bg-gray-50/50 flex items-center">
          <div className="p-2 rounded-full bg-blue-100 text-blue-600 mr-3">
            <User className="w-5 h-5" />
          </div>
          <div>
            <p className="font-semibold text-sm text-gray-800">{user.nama}</p>
            <p className="text-xs text-gray-500">Mahasiswa Aktif</p>
          </div>
        </div>

        {/* Opsi Menu */}
        <nav className="p-2">
          <button
            onClick={handleProfileEdit}
            className="flex items-center w-full p-3 text-sm text-gray-700 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition duration-150"
          >
            <Settings className="w-4 h-4 mr-3" />
            Edit Profil
          </button>

          <div className="border-t border-gray-100 my-1"></div>

          <button
            onClick={handleLogout}
            className="flex items-center w-full p-3 text-sm text-red-600 rounded-lg hover:bg-red-50 transition duration-150"
          >
            <LogOut className="w-4 h-4 mr-3" />
            Keluar (Logout)
          </button>
        </nav>
      </div>
    </>
  );

  // ⬅️ Gunakan Portal untuk merender modalContent ke 'modal-root'
  return ReactDOM.createPortal(
    modalContent,
    document.getElementById("modal-root")
  );
};

export default ProfileMenuModal;
