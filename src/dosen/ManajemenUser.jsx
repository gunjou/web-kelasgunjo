import React, { useState, useEffect } from "react";
import {
  Users,
  UserPlus,
  Search,
  Edit,
  Trash2,
  UserCheck,
  UserX,
  Mail,
  BookOpen,
  X,
  Plus,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

// ====================================================================
// 1. DATA MOCK MAHASISWA & MATA KULIAH
// ====================================================================

const initialStudents = [
  {
    id: 1,
    identity: "2021001",
    name: "Andi Pratama",
    email: "andi@mail.com",
    status: "Aktif",
    courses: ["Pemrograman Web", "Sistem Basis Data"],
  },
  {
    id: 2,
    identity: "2021002",
    name: "Budi Santoso",
    email: "budi@mail.com",
    status: "Aktif",
    courses: ["Jaringan Komputer", "Kecerdasan Buatan", "Struktur Data"],
  },
  {
    id: 3,
    identity: "2021003",
    name: "Cindy Wijaya",
    email: "cindy@mail.com",
    status: "Nonaktif",
    courses: ["Pemrograman Web"],
  },
  {
    id: 4,
    identity: "2021004",
    name: "Dina Amelia",
    email: "dina@mail.com",
    status: "Aktif",
    courses: ["Algoritma", "Sistem Operasi"],
  },
  {
    id: 5,
    identity: "2021005",
    name: "Eka Putra",
    email: "eka@mail.com",
    status: "Aktif",
    courses: ["Fisika Dasar", "Matematika Diskrit"],
  },
  {
    id: 6,
    identity: "2021006",
    name: "Fajar Bahari",
    email: "fajar@mail.com",
    status: "Aktif",
    courses: ["Pemrograman Java"],
  },
];

// ====================================================================
// 2. KOMPONEN MODAL (TAMBAH/EDIT MAHASISWA)
// ====================================================================

const StudentModal = ({ isOpen, onClose, onSave, studentData }) => {
  const [formData, setFormData] = useState({
    identity: "",
    name: "",
    email: "",
    status: "Aktif",
    courses: [],
  });
  const [newCourse, setNewCourse] = useState("");
  const [user, setUser] = useState("");

  useEffect(() => {
    if (studentData) setFormData(studentData);
    else
      setFormData({
        identity: "",
        name: "",
        email: "",
        status: "Aktif",
        courses: [],
      });
  }, [studentData, isOpen]);

  const handleAddCourse = () => {
    if (
      newCourse.trim() !== "" &&
      !formData.courses.includes(newCourse.trim())
    ) {
      setFormData({
        ...formData,
        courses: [...formData.courses, newCourse.trim()],
      });
      setNewCourse("");
    }
  };

  const handleRemoveCourse = (courseToRemove) => {
    setFormData({
      ...formData,
      courses: formData.courses.filter((c) => c !== courseToRemove),
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h3 className="text-lg font-bold text-gray-800">
            {studentData ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-4 max-h-[75vh] overflow-y-auto"
        >
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              NIM Mahasiswa
            </label>
            <input
              type="text"
              required
              placeholder="2021001"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              value={formData.identity}
              onChange={(e) =>
                setFormData({ ...formData, identity: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Nama Lengkap
            </label>
            <input
              type="text"
              required
              placeholder="Nama lengkap"
              className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Email
              </label>
              <input
                type="email"
                required
                placeholder="email@mhs.com"
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-sm"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">
                Status
              </label>
              <select
                className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white text-sm"
                value={formData.status}
                onChange={(e) =>
                  setFormData({ ...formData, status: e.target.value })
                }
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
          </div>

          <div className="pt-2">
            <label className="block text-xs font-bold text-gray-700 mb-2">
              Mata Kuliah
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Tambah matkul..."
                className="flex-1 p-2 border border-gray-300 rounded-lg text-xs outline-none focus:border-blue-500"
                value={newCourse}
                onChange={(e) => setNewCourse(e.target.value)}
                onKeyPress={(e) =>
                  e.key === "Enter" && (e.preventDefault(), handleAddCourse())
                }
              />
              <button
                type="button"
                onClick={handleAddCourse}
                className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {formData.courses.map((course, index) => (
                <div
                  key={index}
                  className="flex items-center bg-gray-100 text-gray-700 px-2 py-0.5 rounded text-[10px] font-medium border border-gray-200"
                >
                  {course}
                  <button
                    type="button"
                    onClick={() => handleRemoveCourse(course)}
                    className="ml-1.5 text-gray-400 hover:text-red-500"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition text-sm"
            >
              Batal
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition text-sm shadow-md"
            >
              Simpan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ====================================================================
// 3. KOMPONEN UTAMA
// ====================================================================

const ManajemenUser = () => {
  const [students, setStudents] = useState(initialStudents);
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [users, setUsers] = useState(null);

  const filteredStudents = students.filter((s) => {
    return (
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.identity.includes(searchTerm) ||
      s.courses.some((c) => c.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  const handleSaveStudent = (data) => {
    if (data.id) {
      setUsers(students.map((s) => (s.id === data.id ? data : s)));
    } else {
      setStudents([...students, { ...data, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    console.log(`Menghapus mahasiswa ID: ${id}`);
    setStudents(students.filter((s) => s.id !== id));
  };

  const toggleStatus = (id) => {
    setStudents(
      students.map((s) =>
        s.id === id
          ? { ...s, status: s.status === "Aktif" ? "Nonaktif" : "Aktif" }
          : s,
      ),
    );
  };

  return (
    <div className="p-3 sm:p-5 bg-gray-50 min-h-screen font-sans">
      {/* Header Compact */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-800 flex items-center">
            <Users className="w-5 h-5 mr-2 text-blue-600" />
            Manajemen Mahasiswa
          </h1>
          <p className="text-xs text-gray-500">
            Kelola data akademik mahasiswa aktif.
          </p>
        </div>
        <button
          onClick={() => {
            setSelectedStudent(null);
            setIsModalOpen(true);
          }}
          className="flex items-center px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition shadow-sm text-xs w-full sm:w-auto justify-center"
        >
          <UserPlus className="w-4 h-4 mr-2" />
          Tambah Mahasiswa
        </button>
      </div>

      {/* Search Bar Ringkas */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder="Cari NIM, Nama, atau Matkul..."
          className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-500 outline-none shadow-xs text-xs"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Content Container dengan Table Dense */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  NIM
                </th>
                <th className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  Nama
                </th>
                <th className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider">
                  Mata Kuliah
                </th>
                <th className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider text-center">
                  Status
                </th>
                <th className="px-4 py-2 text-[10px] font-bold text-gray-500 uppercase tracking-wider text-right">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="hover:bg-blue-50/50 transition-colors"
                >
                  <td className="px-4 py-1.5 whitespace-nowrap">
                    <span className="text-[12px] font-mono font-semibold text-gray-700">
                      {student.identity}
                    </span>
                  </td>
                  <td className="px-4 py-1.5">
                    <div className="flex items-center">
                      <div className="w-6 h-6 rounded-md bg-blue-600 text-white flex items-center justify-center font-bold text-[10px] mr-2 flex-shrink-0">
                        {student.name.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[12px] font-semibold text-gray-800 leading-none">
                          {student.name}
                        </span>
                        <span className="text-[10px] text-gray-400 mt-0.5">
                          {student.email}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-1.5">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {student.courses.map((course, idx) => (
                        <span
                          key={idx}
                          className="bg-white text-gray-600 px-1.5 py-0.5 rounded text-[9px] font-medium border border-gray-200 flex items-center"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-1.5 text-center">
                    <button
                      onClick={() => toggleStatus(student.id)}
                      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold ${
                        student.status === "Aktif"
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {student.status}
                    </button>
                  </td>
                  <td className="px-4 py-1.5 text-right whitespace-nowrap">
                    <button
                      onClick={() => {
                        setSelectedStudent(student);
                        setIsModalOpen(true);
                      }}
                      className="p-1 text-gray-400 hover:text-blue-600 transition"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(student.id)}
                      className="p-1 text-gray-400 hover:text-red-500 transition ml-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View tetap Card namun lebih ringkas */}
        <div className="md:hidden divide-y divide-gray-100">
          {filteredStudents.map((student) => (
            <div key={student.id} className="p-3 bg-white">
              <div className="flex justify-between items-center mb-1">
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                  {student.identity}
                </span>
                <span
                  className={`text-[10px] font-bold ${student.status === "Aktif" ? "text-green-600" : "text-red-500"}`}
                >
                  {student.status}
                </span>
              </div>
              <h4 className="text-xs font-bold text-gray-800 mb-1">
                {student.name}
              </h4>
              <div className="flex flex-wrap gap-1 mb-2">
                {student.courses.map((course, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] text-gray-500 bg-gray-50 px-1 rounded border border-gray-100"
                  >
                    {course}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[9px] text-gray-400">
                  {student.email}
                </span>
                <div className="flex gap-2">
                  <Edit
                    onClick={() => {
                      setSelectedStudent(student);
                      setIsModalOpen(true);
                    }}
                    className="w-3.5 h-3.5 text-blue-500"
                  />
                  <Trash2
                    onClick={() => handleDelete(student.id)}
                    className="w-3.5 h-3.5 text-red-400"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredStudents.length === 0 && (
          <div className="p-10 text-center">
            <p className="text-xs text-gray-400 italic">
              Data tidak ditemukan.
            </p>
          </div>
        )}
      </div>

      {/* Footer Ringkas */}
      <div className="mt-3 flex justify-between items-center text-[10px] text-gray-400 px-1">
        <p>
          Total: <strong>{filteredStudents.length}</strong> Mahasiswa
        </p>
        <div className="flex items-center">
          <ShieldCheck className="w-3 h-3 mr-1 text-green-500" />
          Data Aman
        </div>
      </div>

      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveStudent}
        studentData={selectedStudent}
      />
    </div>
  );
};

export default ManajemenUser;
