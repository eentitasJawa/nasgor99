import Link from "next/link";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="bg-yellow-400 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-extrabold text-gray-900 cursor-pointer">
            nasgor<span className="text-white">99</span>
          </h1>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/dashboard" className="font-semibold text-gray-800 hover:text-white">
            Dashboard
          </Link>

          {session && (
            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="bg-white text-yellow-600 px-4 py-2 rounded-full font-semibold hover:bg-yellow-50 transition"
            >
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
