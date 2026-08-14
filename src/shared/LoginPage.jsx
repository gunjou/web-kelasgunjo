import React, { useState } from "react";
import { Mail, Lock, Eye, BookOpen, Star, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom"; // ⬅️ Import useNavigate
import Api from "../utils/Api"; // ⬅️ Import API handler

const LoginPage = () => {
  const navigate = useNavigate();

  // State untuk input form
  const [nim, setNim] = useState("");
  const [password, setPassword] = useState("");

  // State untuk UI
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  // --- Login Handler ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const credentials = {
      nim,
      password,
    };

    if (!credentials.nim || !credentials.password) {
      setError("NIM/Email dan Kata Sandi wajib diisi.");
      setLoading(false);
      return;
    }

    try {
      // const response = await Api.post("/auth/login", credentials);

      // const { token, user } = response.data.data;
      // // console.log(response.data.data);

      // // 1. Simpan Token dan Data Pengguna
      // localStorage.setItem("token", token);
      // localStorage.setItem("user", JSON.stringify(user));

      // 2. Logika Navigasi berdasarkan Role (PERUBAHAN UTAMA)
      if (nim === "mahasiswa") {
        // Arahkan Mahasiswa ke dashboard standar
        navigate("/dashboard");
      } else {
        // Arahkan role lain (misalnya 'dosen', 'admin') ke dashboard-dosen
        navigate("/dosen/dashboard");
      }
    } catch (err) {
      let errorMessage = "Terjadi kesalahan saat mencoba login.";

      // Menangkap error dari mock API/interceptor
      if (err.message === "Invalid username or password") {
        errorMessage = "NIM/Email atau Kata Sandi salah.";
      } else if (err.message) {
        errorMessage = err.message;
      }

      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    // Outer container for the whole screen, simulating a mobile device viewport
    <div className="min-h-screen bg-blue-50 flex items-center justify-center p-4">
      {/* Centered card-like structure, simulating the app's main content area */}
      <div className="w-full max-w-sm p-8 bg-white rounded-xl shadow-2xl relative overflow-hidden">
        {/* Background elements (books and stars) */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <BookOpen className="absolute top-4 left-4 w-12 h-12 text-blue-300 transform rotate-12" />
          <BookOpen className="absolute bottom-4 right-4 w-16 h-16 text-blue-300 transform -rotate-12" />
          <Star className="absolute top-1/4 right-1/4 w-4 h-4 text-blue-300" />
        </div>

        {/* Logo and Title Section */}
        <div className="flex flex-col items-center mb-8 relative z-10">
          <div className="p-3 rounded-full bg-white shadow-md mb-2">
            <BookOpen className="w-12 h-12 text-blue-700" />
          </div>
          <h1 className="text-2xl font-semibold text-gray-800">KelasGunjo</h1>
        </div>

        {/* Login Form Section */}
        <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm font-medium border border-red-300">
              {error}
            </div>
          )}

          {/* 1. Username or Email Input */}
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="NIM"
              value={nim}
              onChange={(e) => setNim(e.target.value)}
              className="w-full py-3 pl-10 pr-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out placeholder:text-gray-500"
              aria-label="NIM"
              disabled={loading}
            />
          </div>

          {/* 2. Password Input */}
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type={showPassword ? "text" : "password"} // ⬅️ Dikelola oleh state
              placeholder="Kata Sandi"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-3 pl-10 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150 ease-in-out placeholder:text-gray-500"
              aria-label="Password"
              disabled={loading}
            />
            {/* Eye icon for showing/hiding password */}
            <Eye
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 cursor-pointer hover:text-gray-600"
              onClick={() => setShowPassword(!showPassword)} // ⬅️ Toggle state
            />
          </div>

          {/* 3. MASUK (Login) Button */}
          <button
            type="submit"
            className={`
              w-full py-3 mt-6 text-lg font-medium text-white rounded-lg shadow-lg transition duration-200 ease-in-out
              flex items-center justify-center 
              ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : "bg-blue-500 hover:bg-blue-600"
              }
            `}
            disabled={loading}
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Memproses...
              </>
            ) : (
              "MASUK"
            )}
          </button>
        </form>

        {/* Footer Links and Sign Up */}
        <div className="text-center mt-4 relative z-10">
          {/* Forgot Password Link */}
          <a
            href="#"
            className="text-sm text-gray-500 hover:text-blue-600 transition duration-150 ease-in-out"
          >
            Lupa Kata Sandi?
          </a>

          {/* Separator and Daftar Sekarang (Sign Up) Link */}
          <p className="mt-8 text-sm text-gray-600">
            Belum punya akun? <span className="text-blue-500 font-bold">★</span>
            <a
              href="#"
              className="ml-1 font-semibold text-blue-600 hover:text-blue-700 transition duration-150 ease-in-out"
            >
              Daftar Sekarang
            </a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
