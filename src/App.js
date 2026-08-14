import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import LoginPage from "./shared/LoginPage";
import DashboardMahasiswa from "./mahasiswa/DashboardMahasiswa";
import JadwalKuliah from "./mahasiswa/JadwalKuliah";
import MateriKuliah from "./mahasiswa/MateriKuliah";
import NilaiMahasiswa from "./mahasiswa/NilaiMahasiswa";
import PengumumanMahasiswa from "./mahasiswa/PengumumanMahasiswa";
import DashboardDosen from "./dosen/DashboardDosen";
import LayoutDosen from "./dosen/LayoutDosen";
import AbsensiDosen from "./dosen/AbsensiDosen";
import ManajemenUser from "./dosen/ManajemenUser";

function App() {
  return (
    <Router>
      <Routes>
        {/* Routes for landing, login, and register pages */}
        <Route path="/login" element={<LoginPage />} />

        {/* Menu Mahasiswa */}
        <Route path="/dashboard" element={<DashboardMahasiswa />} />
        <Route path="/jadwal-kuliah" element={<JadwalKuliah />} />
        <Route path="/materi-kuliah" element={<MateriKuliah />} />
        <Route path="/nilai" element={<NilaiMahasiswa />} />
        <Route path="/pengumuman" element={<PengumumanMahasiswa />} />

        {/* Menu Dosen */}
        <Route
          path="/dosen/dashboard"
          element={
            <LayoutDosen>
              <DashboardDosen />
            </LayoutDosen>
          }
        />
        <Route
          path="/dosen/absensi"
          element={
            <LayoutDosen>
              <AbsensiDosen />
            </LayoutDosen>
          }
        />
        <Route
          path="/dosen/users"
          element={
            <LayoutDosen>
              <ManajemenUser />
            </LayoutDosen>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
