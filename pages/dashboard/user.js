import { signOut } from "next-auth/react";

export default function UserDashboard() {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Header User */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-extrabold text-gray-800">
          Dashboard User 👋
        </h1>

        {/* Tombol Logout */}
        <button
          onClick={() => signOut({ callbackUrl: "/login" })}
          className="bg-yellow-400 hover:bg-yellow-500 text-white font-bold px-6 py-2 rounded-lg shadow transition"
        >
          Logout
        </button>
      </div>

      {/* Konten */}
      <div className="bg-white rounded-xl shadow p-6">
        <p className="text-gray-600">
          Selamat datang di sistem pemesanan nasgor99.  
          Silakan pilih menu dan lakukan transaksi.
        </p>
      </div>
    </div>
  );
}
