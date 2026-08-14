import React, { useState } from "react";
import {
  Plus,
  Clock,
  Edit,
  Trash2,
  Zap,
  Lock,
  List,
  Calendar,
  User,
  Check,
  X,
  Search,
  MapPin,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

// ====================================================================
// 1. DATA MOCK
// ====================================================================

const mockSesiAbsensi = [
  {
    id: 1,
    matkul: "Pemrograman Web Lanjut",
    jadwal: "Senin, 08:00 - 09:30",
    lokasi: "B-201",
    status: "Aktif",
    totalMahasiswa: 35,
    hadir: 15,
    waktuMulai: "08:00",
    waktuSelesai: "09:30",
  },
  {
    id: 2,
    matkul: "Sistem Basis Data",
    jadwal: "Selasa, 10:00 - 11:30",
    lokasi: "A-105",
    status: "Ditutup",
    totalMahasiswa: 40,
    hadir: 40,
    waktuMulai: "10:00",
    waktuSelesai: "11:30",
  },
  {
    // Sesi 3 status Aktif, hadir 0 (untuk testing)
    id: 3,
    matkul: "Jaringan Komputer",
    jadwal: "Rabu, 14:00 - 15:30",
    lokasi: "C-305",
    status: "Aktif",
    totalMahasiswa: 30,
    hadir: 0,
    waktuMulai: "14:00",
    waktuSelesai: "15:30",
  },
];

const mockJadwalKuliah = [
  {
    id: "PWL-S",
    course: "Pemrograman Web Lanjut",
    day: "Senin",
    time: "08:00 - 09:30",
    room: "B-201",
  },
  {
    id: "SBD-S",
    course: "Sistem Basis Data",
    day: "Selasa",
    time: "10:00 - 11:30",
    room: "A-105",
  },
  {
    id: "JK-R",
    course: "Jaringan Komputer",
    day: "Rabu",
    time: "14:00 - 15:30",
    room: "C-305",
  },
  {
    id: "AI-K",
    course: "Kecerdasan Buatan",
    day: "Kamis",
    time: "13:00 - 14:30",
    room: "D-101",
  },
];

const mockPresensiDetail = {
  1: [
    { nim: "2021001", nama: "Andi Pratama", status: "Hadir", waktu: "08:05" },
    { nim: "2021002", nama: "Budi Santoso", status: "Hadir", waktu: "08:01" },
    {
      nim: "2021003",
      nama: "Cindy Wijaya",
      status: "Terlambat",
      waktu: "08:15",
    },
    { nim: "2021004", nama: "Dina Amelia", status: "Alpa", waktu: "-" },
    { nim: "2021005", nama: "Eko Fitri", status: "Hadir", waktu: "08:03" },
  ],
  2: [
    { nim: "2021001", nama: "Andi Pratama", status: "Hadir", waktu: "10:00" },
    { nim: "2021002", nama: "Budi Santoso", status: "Hadir", waktu: "10:02" },
    { nim: "2021003", nama: "Cindy Wijaya", status: "Hadir", waktu: "10:05" },
    { nim: "2021004", nama: "Dina Amelia", status: "Hadir", waktu: "10:03" },
  ],
  3: [
    { nim: "2021001", nama: "Andi Pratama", status: "Alpa", waktu: "-" },
    { nim: "2021002", nama: "Budi Santoso", status: "Alpa", waktu: "-" },
    { nim: "2021003", nama: "Cindy Wijaya", status: "Alpa", waktu: "-" },
    { nim: "2021004", nama: "Dina Amelia", status: "Alpa", waktu: "-" },
  ],
};

// ====================================================================
// 2. SUB-KOMPONEN UI
// ====================================================================

// --- Sub-komponen Input untuk Modal ---
const InputGroup = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  icon: Icon,
  readOnly = false,
  placeholder = "",
  required = false,
}) => (
  <div className="space-y-1">
    <label htmlFor={name} className="text-sm font-medium text-gray-700 block">
      {label} {required && <span className="text-red-500">*</span>}
    </label>
    <div className="relative">
      {Icon && (
        <Icon className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
      )}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
        placeholder={placeholder}
        className={`w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 ${
          readOnly ? "bg-gray-100" : "bg-white"
        } ${Icon ? "pl-10" : ""}`}
        required={required}
      />
    </div>
  </div>
);

// --- Komponen Modal untuk Membuat/Mengedit Sesi ---
const SessionModal = ({ isOpen, onClose, onSubmit, sessionData }) => {
  const [formData, setFormData] = useState(sessionData || {});

  // Reset form data saat modal dibuka untuk sesi baru
  React.useEffect(() => {
    setFormData(sessionData || {});
  }, [sessionData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectJadwal = (jadwal) => {
    const [waktuMulai, waktuSelesai] = jadwal.time.split(" - ");
    setFormData({
      ...formData,
      matkul: jadwal.course,
      jadwal: `${jadwal.day}, ${jadwal.time}`,
      lokasi: jadwal.room,
      waktuMulai: waktuMulai,
      waktuSelesai: waktuSelesai,
      jadwalId: jadwal.id,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.matkul ||
      !formData.waktuMulai ||
      !formData.waktuSelesai ||
      !formData.lokasi
    ) {
      // Menggunakan console.error sebagai pengganti alert/confirm
      console.error("Error: Semua field wajib diisi.");
      return;
    }
    onSubmit(formData);
    setFormData({}); // Kosongkan form setelah submit
    onClose();
  };

  const isEdit = sessionData && sessionData.id;

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl w-full max-w-lg shadow-2xl scale-100 transition duration-300 transform"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">
            {isEdit ? "Edit Sesi Absensi" : "Buat Sesi Absensi Baru"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 space-y-4 overflow-y-auto max-h-[80vh]"
        >
          {/* 1. Pilih Jadwal (Hanya untuk Buat Baru) */}
          {!isEdit && (
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700 block">
                Pilih Jadwal Kuliah <span className="text-red-500">*</span>
              </label>
              <select
                onChange={(e) => {
                  const selectedJadwal = mockJadwalKuliah.find(
                    (j) => j.id === e.target.value
                  );
                  if (selectedJadwal) handleSelectJadwal(selectedJadwal);
                  else setFormData({});
                }}
                required
                value={formData.jadwalId || ""}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="">-- Pilih Jadwal --</option>
                {mockJadwalKuliah.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.course} ({j.day}, {j.time})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* 2. Detail Jadwal (Hanya tampilan) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputGroup
              label="Mata Kuliah"
              name="matkul"
              value={formData.matkul || ""}
              readOnly
            />
            <InputGroup
              label="Jadwal"
              name="jadwal"
              value={formData.jadwal || ""}
              readOnly
            />
          </div>

          {/* 3. Waktu dan Lokasi Absensi */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <InputGroup
              label="Waktu Mulai"
              name="waktuMulai"
              type="time"
              value={formData.waktuMulai || ""}
              onChange={handleChange}
              required
            />
            <InputGroup
              label="Waktu Selesai"
              name="waktuSelesai"
              type="time"
              value={formData.waktuSelesai || ""}
              onChange={handleChange}
              required
            />
          </div>

          <InputGroup
            label="Lokasi Absensi (Ruangan)"
            name="lokasi"
            icon={MapPin}
            value={formData.lokasi || ""}
            onChange={handleChange}
            placeholder="Contoh: B-201"
            required
          />

          <div className="pt-4 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg shadow-md hover:bg-blue-700 transition flex items-center"
            >
              {isEdit ? (
                <Edit className="w-4 h-4 mr-1" />
              ) : (
                <Plus className="w-4 h-4 mr-1" />
              )}
              {isEdit ? "Simpan Perubahan" : "Buat Sesi"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Komponen untuk Sesi Absensi ---
const SesiAbsensi = ({ sesiList, setSesiList, setDetailView }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sessionToEdit, setSessionToEdit] = useState(null);

  const handleCreateUpdateSession = (newSession) => {
    if (newSession.id) {
      // Edit Sesi
      setSesiList(
        sesiList.map((s) => (s.id === newSession.id ? newSession : s))
      );
      console.log("Sesi berhasil diubah:", newSession);
    } else {
      // Buat Sesi Baru
      // Cari ID maksimal dan tambahkan 1
      const maxId =
        sesiList.length > 0 ? Math.max(...sesiList.map((s) => s.id)) : 0;
      const newId = maxId + 1;
      const newSesi = {
        ...newSession,
        id: newId,
        status: "Aktif",
        totalMahasiswa: 30 + Math.floor(Math.random() * 10),
        hadir: 0,
      };
      setSesiList([...sesiList, newSesi]);
      console.log("Sesi baru berhasil dibuat:", newSesi);
    }
  };

  const handleToggleStatus = (id) => {
    const updatedList = sesiList.map((s) =>
      s.id === id
        ? { ...s, status: s.status === "Aktif" ? "Ditutup" : "Aktif" }
        : s
    );
    setSesiList(updatedList);
    const status = updatedList.find((s) => s.id === id).status;
    console.log(`Sesi ID ${id} diubah status menjadi ${status}`);
  };

  const handleDelete = (id) => {
    // Di dunia nyata ini akan menggunakan modal konfirmasi kustom
    console.log(`[PERINGATAN] Sesi dengan ID ${id} telah dihapus.`);
    setSesiList(sesiList.filter((s) => s.id !== id));
  };

  const handleEdit = (session) => {
    setSessionToEdit(session);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center p-4 bg-white rounded-xl shadow-md border border-gray-100">
        <h3 className="text-xl font-semibold text-gray-800 flex items-center mb-4 sm:mb-0">
          <List className="w-6 h-6 mr-2 text-blue-600" />
          Daftar Sesi Absensi Aktif
        </h3>
        <button
          onClick={() => {
            setSessionToEdit(null);
            setIsModalOpen(true);
          }}
          className="px-4 py-2 w-full sm:w-auto bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition flex items-center justify-center text-sm font-medium"
        >
          <Plus className="w-5 h-5 mr-2" />
          Buat Sesi Baru
        </button>
      </div>

      {/* List Sesi */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        {sesiList.length === 0 ? (
          <p className="text-center text-gray-500 p-8">
            Belum ada sesi absensi yang dibuat. Klik 'Buat Sesi Baru' untuk
            memulai.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Mata Kuliah
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jadwal / Lokasi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Waktu
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Presensi
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sesiList.map((sesi) => (
                  <tr key={sesi.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <p className="text-sm font-medium text-gray-900">
                        {sesi.matkul}
                      </p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sesi.jadwal} ({sesi.lokasi})
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sesi.waktuMulai} - {sesi.waktuSelesai}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setDetailView(sesi)}
                        className="text-blue-600 hover:text-blue-900 transition font-semibold flex items-center"
                      >
                        {sesi.hadir} / {sesi.totalMahasiswa} Hadir
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          sesi.status === "Aktif"
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {sesi.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 flex justify-center">
                      <button
                        onClick={() => handleToggleStatus(sesi.id)}
                        title={
                          sesi.status === "Aktif"
                            ? "Tutup Sesi"
                            : "Aktifkan Sesi"
                        }
                        className={`p-2 rounded-full transition ${
                          sesi.status === "Aktif"
                            ? "text-red-600 hover:bg-red-100"
                            : "text-green-600 hover:bg-green-100"
                        }`}
                      >
                        {sesi.status === "Aktif" ? (
                          <Lock className="w-5 h-5" />
                        ) : (
                          <Zap className="w-5 h-5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleEdit(sesi)}
                        title="Edit Sesi"
                        className="p-2 text-blue-600 hover:bg-blue-100 rounded-full transition"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDelete(sesi.id)}
                        title="Hapus Sesi"
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <SessionModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSessionToEdit(null);
        }}
        onSubmit={handleCreateUpdateSession}
        sessionData={sessionToEdit}
      />
    </div>
  );
};

// --- Komponen untuk Presensi Mahasiswa (Detail View) ---
const PresensiMahasiswa = ({ detailView, setDetailView }) => {
  // Menghindari penggunaan window.confirm/alert yang tidak didukung
  const showModalConfirmation = (nama) => {
    console.log(`[ACTION] Mengubah status kehadiran untuk: ${nama}`);
    // Di aplikasi nyata, ini akan menampilkan modal kustom untuk edit
  };

  // Mengambil data presensi berdasarkan ID sesi
  const [presensiList, setPresensiList] = useState(
    mockPresensiDetail[detailView.id] || []
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [sortKey, setSortKey] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc"); // 'asc' or 'desc'

  // Filter dan Sort Logic
  const filteredAndSortedList = presensiList
    .filter(
      (p) =>
        p.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.nim.includes(searchTerm)
    )
    .sort((a, b) => {
      if (!sortKey) return 0;
      const aValue = a[sortKey];
      const bValue = b[sortKey];

      if (aValue < bValue) return sortOrder === "asc" ? -1 : 1;
      if (aValue > bValue) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  // Header Kolom untuk Tabel
  const tableHeaders = [
    { key: "nim", label: "NIM" },
    { key: "nama", label: "Nama Mahasiswa" },
    { key: "status", label: "Status" },
    { key: "waktu", label: "Waktu Presensi" },
  ];

  return (
    <div className="space-y-6">
      {/* Header Detail Sesi */}
      <div className="p-4 bg-white rounded-xl shadow-md border-l-4 border-blue-600">
        <div className="flex justify-between items-start mb-2 flex-wrap">
          <h3 className="text-xl font-bold text-gray-800">
            Detail Presensi: {detailView.matkul}
          </h3>
          <button
            onClick={() => setDetailView(null)}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium flex items-center transition duration-150 mt-2 sm:mt-0"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Kembali ke Daftar Sesi
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-y-2 text-sm text-gray-600">
          <p>
            <strong>Jadwal:</strong> {detailView.jadwal}
          </p>
          <p>
            <strong>Lokasi:</strong> {detailView.lokasi}
          </p>
          <p>
            <strong>Waktu:</strong> {detailView.waktuMulai} -{" "}
            {detailView.waktuSelesai}
          </p>
        </div>
        <p className="mt-4 text-md font-semibold text-gray-700">
          Total Hadir:{" "}
          <span className="text-green-600">{detailView.hadir}</span> /{" "}
          {detailView.totalMahasiswa} Mahasiswa
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md">
        <div className="relative w-full max-w-sm">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Cari Mahasiswa (NIM/Nama)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Tabel Presensi Detail */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                {tableHeaders.map((header) => (
                  <th
                    key={header.key}
                    onClick={() => handleSort(header.key)}
                    className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center">
                      {header.label}
                      {sortKey === header.key &&
                        (sortOrder === "asc" ? (
                          <ChevronUp className="w-4 h-4 ml-1" />
                        ) : (
                          <ChevronDown className="w-4 h-4 ml-1" />
                        ))}
                      {sortKey !== header.key && (
                        <ChevronDown className="w-4 h-4 ml-1 opacity-20" />
                      )}
                    </div>
                  </th>
                ))}
                {/* Kolom Aksi (Edit Status Kehadiran) */}
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAndSortedList.length > 0 ? (
                filteredAndSortedList.map((presensi) => (
                  <tr
                    key={presensi.nim}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {presensi.nim}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {presensi.nama}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          presensi.status === "Hadir"
                            ? "bg-green-100 text-green-800"
                            : presensi.status === "Terlambat"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {presensi.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {presensi.waktu}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                      {/* Tombol Aksi untuk mengedit status */}
                      <button
                        onClick={() => showModalConfirmation(presensi.nama)}
                        className="text-blue-600 hover:text-blue-900 transition text-xs p-1 rounded-full hover:bg-blue-50"
                        title="Ubah Status Kehadiran Manual"
                      >
                        <Edit className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center text-gray-500 py-8">
                    Tidak ada data presensi yang cocok dengan pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// ====================================================================
// 3. KOMPONEN UTAMA (Main App Component)
// ====================================================================

const AbsensiDosen = () => {
  // Hanya mempertahankan state untuk daftar sesi dan detail view
  const [sesiList, setSesiList] = useState(mockSesiAbsensi);
  const [detailView, setDetailView] = useState(null); // Menyimpan sesi yang sedang dilihat detailnya

  return (
    <div className="min-h-full p-4 sm:p-6 lg:p-8 font-sans">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6 flex items-center">
        <Calendar className="w-7 h-7 mr-3 text-blue-600" />
        Manajemen Absensi Dosen
      </h1>

      <div className="max-w-7xl mx-auto">
        {/* Hapus Navigasi TAB */}

        {/* Content Area - Beralih antara Daftar Sesi atau Detail */}
        {detailView ? (
          // Tampilan Detail Presensi Mahasiswa
          <PresensiMahasiswa
            detailView={detailView}
            setDetailView={setDetailView}
          />
        ) : (
          // Tampilan Daftar Sesi Absensi
          <SesiAbsensi
            sesiList={sesiList}
            setSesiList={setSesiList}
            setDetailView={setDetailView}
          />
        )}
      </div>
    </div>
  );
};

export default AbsensiDosen;
