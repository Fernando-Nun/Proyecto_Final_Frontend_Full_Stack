"use client";

import "./globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { isAuthenticated, logout, getUserFromToken } from "@/lib/auth";
import { useEffect, useState } from "react";
import { HiHome, HiUsers, HiInformationCircle, HiLogin, HiLogout, HiUserAdd, HiMenu, HiX, HiShieldCheck } from "react-icons/hi";

function Navbar() {
  const pathname = usePathname();
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUser(getUserFromToken());
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const linkClass = (path) => {
    const isActive = pathname === path;
    return `flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-white/20 text-white shadow-sm"
        : "text-white/80 hover:bg-white/10 hover:text-white"
    }`;
  };

  return (
    <nav className="gradient-bg shadow-xl sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="bg-white/20 p-2 rounded-lg">
              <HiShieldCheck className="text-white text-xl" />
            </div>
            <Link href="/" className="text-white font-bold text-lg tracking-tight">
              Sistema de Reclusos
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-1">
            <Link href="/" className={linkClass("/")}>
              <HiHome className="text-lg" />
              Inicio
            </Link>
            <Link href="/reclusos" className={linkClass("/reclusos")}>
              <HiUsers className="text-lg" />
              Reclusos
            </Link>
            <Link href="/about" className={linkClass("/about")}>
              <HiInformationCircle className="text-lg" />
              Acerca de
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            {loggedIn ? (
              <>
                {user?.role === "admin" && (
                  <Link href="/reclusos/nuevo" className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 shadow-md hover:shadow-lg">
                    <HiUserAdd className="text-lg" />
                    Nuevo
                  </Link>
                )}
                <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-lg">
                  <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold uppercase">
                    {user?.email?.[0] || "U"}
                  </div>
                  <div className="text-xs">
                    <p className="text-white/90 font-medium">{user?.email}</p>
                    <p className="text-white/60 capitalize">{user?.role}</p>
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 bg-red-500/80 hover:bg-red-500 text-white px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                >
                  <HiLogout className="text-lg" />
                  Salir
                </button>
              </>
            ) : (
              <Link href="/login" className="flex items-center gap-1.5 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                <HiLogin className="text-lg" />
                {"Iniciar sesi\u00f3n"}
              </Link>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <HiX className="text-2xl" /> : <HiMenu className="text-2xl" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden pb-4 animate-slide-down">
            <div className="flex flex-col gap-1">
              <Link href="/" className={linkClass("/")}>
                <HiHome className="text-lg" /> Inicio
              </Link>
              <Link href="/reclusos" className={linkClass("/reclusos")}>
                <HiUsers className="text-lg" /> Reclusos
              </Link>
              <Link href="/about" className={linkClass("/about")}>
                <HiInformationCircle className="text-lg" /> Acerca de
              </Link>
              {loggedIn ? (
                <>
                  {user?.role === "admin" && (
                    <Link href="/reclusos/nuevo" className="flex items-center gap-1.5 bg-emerald-500/80 text-white px-4 py-2 rounded-lg text-sm font-medium">
                      <HiUserAdd className="text-lg" /> Nuevo Recluso
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="flex items-center gap-1.5 bg-red-500/80 text-white px-4 py-2 rounded-lg text-sm font-medium"
                  >
                    <HiLogout className="text-lg" /> {"Cerrar sesi\u00f3n"}
                  </button>
                </>
              ) : (
                <Link href="/login" className="flex items-center gap-1.5 bg-white/20 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  <HiLogin className="text-lg" /> {"Iniciar sesi\u00f3n"}
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-gray-50 min-h-screen">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-200 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex items-center justify-between text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <HiShieldCheck className="text-indigo-400" />
                <span>{"Sistema de Gesti\u00f3n de Reclusos"}</span>
              </div>
              <span>Todos los derechos reservados</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
