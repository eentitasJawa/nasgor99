import { signOut } from "next-auth/react";
import { useRouter } from "next/router";

export default function AdminDashboard() {
  const { error } = useRouter().query;

  return (
    <div className="dashboard">
      {error === "forbidden" && (
        <div className="alert"> Akses ditolak</div>
      )}

      <div className="dashboard-header">
        <h1>Dashboard Admin</h1>
        <button onClick={() => signOut({ callbackUrl: "/login" })}>
          Logout
        </button>
      </div>
    </div>
  );
}
