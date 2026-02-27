"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getReclusos } from "@/app/utils/api/getReclusos";
import { isAuthenticated, getUserFromToken } from "@/lib/auth";
import StatusBox from "@/components/StatusBox";

export default function ReclusosPage() {
  const [reclusos, setReclusos] = useState([]);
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
  }, [page]);

  async function loadReclusos() {
    setLoading(true);
    setError("");
    try {
      const data = await getReclusos(page, limit);
      if (Array.isArray(data)) {
        setReclusos(data);
        setTotalPages(1);
      } else if (data && data.data) {
        setReclusos(data.data);
        setTotalPages(data.totalPages || 1);
      } else {
        setReclusos(data || []);
      }
    } catch (err) {
      setError("Error al cargar los reclusos: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  const estadoColor = (estado) => {
    return estado === "Activo"
      ? "bg-green-100 text-green-800"
      : "bg-gray-100 text-gray-800";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-white-800">Reclusos</h1>
        {loggedIn && user?.role === "admin" && (
          <Link
            href="/reclusos/nuevo"
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            + Nuevo Recluso
          </Link>
        )}
      </div>

      {error && <StatusBox type="error" message={error} />}

      {loading ? (
        <p className="text-gray-500">Cargando...</p>
      ) : reclusos.length === 0 ? (
        <p className="text-gray-500">No hay reclusos registrados.</p>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Delito</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reclusos.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">{r.id}</td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{r.nombre}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{r.delito}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${estadoColor(r.estado)}`}>
                        {r.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href={`/reclusos/${r.id}`}
                        className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
                      >
                        Ver detalle
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-center space-x-4 mt-6">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>
            <span className="text-sm text-gray-600">
              Página {page} de {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente
            </button>
          </div>
        </>
      )}
    </div>
  );
}