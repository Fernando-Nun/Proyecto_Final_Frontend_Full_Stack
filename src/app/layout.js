"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isAuthenticated, logout, getUserFromToken } from "@/lib/auth";
import { useEffect, useState } from "react";

function Navbar() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUser(getUserFromToken());
  }, [pathname]);

  const linkClass = (path) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      pathname === path
        ? "bg-indigo-700 text-white"
        : "text-indigo-100 hover:bg-indigo-500 hover:text-white"
    }`;

  return (
    <nav className="bg-indigo-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <Link href="/" className="text-white font-bold text-lg">
              Sistema de Reclusos
            </Link>
            <Link href="/" className={linkClass("/")}>Inicio</Link>
            <Link href="/reclusos" className={linkClass("/reclusos")}>Reclusos</Link>
            <Link href="/about" className={linkClass("/about")}>Acerca de</Link>
          </div>
          <div className="flex items-center space-x-3">
            {loggedIn ? (
              <>
                {user?.role === "admin" && (
                  <Link href="/reclusos/nuevo" className={linkClass("/reclusos/nuevo")}>
                    + Nuevo
                  </Link>
                )}
                <span className="text-indigo-200 text-sm">
                  {user?.email} ({user?.role})
                </span>
                <button
                  onClick={logout}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Cerrar sesión
                </button>
              </>
            ) : (
              <Link href="/login" className={linkClass("/login")}>
                Iniciar sesión
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 min-h-screen">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          {children}
        </main>
      </body>
    </html>
  );
}