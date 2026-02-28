"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getReclusos, getAllReclusos } from "@/app/utils/api/getReclusos";
import { isAuthenticated, getUserFromToken } from "@/lib/auth";
import StatusBox from "@/components/StatusBox";
import { HiUsers, HiUserAdd, HiEye, HiChevronLeft, HiChevronRight, HiSearch } from "react-icons/hi";

export default function ReclusosPage() {
  const [reclusos, setReclusos] = useState([]);
  // when true we fetch the full list instead of paginated results
  // default to false so pagination works on initial load
  const [showAll, setShowAll] = useState(false);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const limit = 5;

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUser(getUserFromToken());
  }, []);

  useEffect(() => {
    loadReclusos();
  }, [page, showAll]);

  async function loadReclusos() {
    setLoading(true);
    setError("");
    try {
      let data;
      if (showAll) {
        // the endpoint /reclusos only returns activos by default on the API side
        // the "all" route returns both activos y liberados
        data = await getAllReclusos();
        // /reclusos/all usually returns an array directly
        setReclusos(Array.isArray(data) ? data : data || []);
        setTotalPages(1);
      } else {
        data = await getReclusos(page, limit);
        if (Array.isArray(data)) {
          // backend might ignore pagination and return full list
          const full = data;
          const pages = Math.ceil(full.length / limit);
          setTotalPages(pages);
          // show only current page slice client‑side
          const start = (page - 1) * limit;
          setReclusos(full.slice(start, start + limit));
        } else if (data && data.data) {
          setReclusos(data.data);
          setTotalPages(data.totalPages || Math.ceil(data.data.length / limit));
        } else if (data && typeof data === 'object') {
          setReclusos(data.reclusos || data.items || []);
          setTotalPages(data.totalPages || 1);
        } else {
          setReclusos(data || []);
          setTotalPages(1);
        }
      }
    } catch (err) {
      setError("Error al cargar los reclusos: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  const estadoColor = (estado) => {
    return estado === "Activo"
      ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
      : "bg-gray-100 text-gray-600 border border-gray-200";
  };

  return (
    <div className="animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-xl bg-indigo-100">
            <HiUsers className="text-2xl text-indigo-600" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Reclusos</h1>
            <p className="text-sm text-gray-500">Listado de registros del sistema</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setShowAll((v) => !v);
              setPage(1); // reset to first page when switching mode
            }}
            className="text-sm px-4 py-2 border rounded-lg hover:bg-gray-100 transition"
          >
            {showAll ? "Ver sólo activos" : "Ver todos"}
          </button>
          {loggedIn && user?.role === "admin" && (
            <Link
              href="/reclusos/nuevo"
              className="flex items-center gap-2 gradient-bg hover:opacity-90 text-white px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <HiUserAdd className="text-lg" />
              Nuevo Recluso
            </Link>
          )}
        </div>
      </div>

      {error && <StatusBox type="error" message={error} />}

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-card rounded-2xl p-6 border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded-lg w-1/3 animate-pulse"></div>
                  <div className="h-3 bg-gray-100 rounded-lg w-1/4 animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : reclusos.length === 0 ? (
        <div className="glass-card rounded-2xl shadow-lg p-12 border border-gray-100 text-center">
          <div className="inline-flex p-4 rounded-2xl bg-gray-100 mb-4">
            <HiSearch className="text-gray-400 text-3xl" />
          </div>
          <p className="text-gray-500 text-lg font-medium">No hay reclusos registrados</p>
          <p className="text-gray-400 text-sm mt-1">Los registros apareceran aqui cuando se agreguen</p>
        </div>
      ) : (
        <>
          <div className="glass-card rounded-2xl shadow-lg overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">ID</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Nombre</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Delito</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Estado</th>
                    <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reclusos.map((r, idx) => (
                    <tr key={r.id} className={`hover:bg-indigo-50/50 transition-colors ${idx !== reclusos.length - 1 ? "border-b border-gray-50" : ""}`}>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gray-100 text-sm font-bold text-gray-600">
                          {r.id}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-white text-sm font-bold uppercase">
                            {r.nombre?.[0] || "?"}
                          </div>
                          <span className="font-semibold text-gray-900">{r.nombre}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{r.delito}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full ${estadoColor(r.estado)}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${r.estado === "Activo" ? "bg-emerald-500" : "bg-gray-400"}`}></span>
                          {r.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Link
                          href={`/reclusos/${r.id}`}
                          className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 text-sm font-semibold transition-colors bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-lg"
                        >
                          <HiEye className="text-base" />
                          Ver detalle
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {!showAll && (
            <div className="flex items-center justify-center gap-3 mt-8">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="flex items-center gap-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                <HiChevronLeft className="text-lg" />
                Anterior
              </button>
              <div className="flex items-center gap-1 px-4 py-2.5 bg-indigo-50 rounded-xl">
                <span className="text-sm font-bold text-indigo-600">{page}</span>
                <span className="text-sm text-gray-400">de</span>
                <span className="text-sm font-bold text-indigo-600">{totalPages}</span>
              </div>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="flex items-center gap-1 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-all shadow-sm"
              >
                Siguiente
                <HiChevronRight className="text-lg" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
