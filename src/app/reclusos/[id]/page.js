"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getReclusoById, deleteRecluso, updateRecluso } from "@/app/utils/api/getReclusos";
import { isAuthenticated, getUserFromToken } from "@/lib/auth";
import StatusBox from "@/components/StatusBox";

export default function ReclusoDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [recluso, setRecluso] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ nombre: "", delito: "", estado: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    setLoggedIn(isAuthenticated());
    setUser(getUserFromToken());
    loadRecluso();
  }, [id]);

  async function loadRecluso() {
    try {
      const data = await getReclusoById(id);
      setRecluso(data);
      setForm({ nombre: data.nombre, delito: data.delito, estado: data.estado });
    } catch (err) {
      setError("Recluso no encontrado");
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const updated = await updateRecluso(id, form);
      setRecluso(updated);
      setEditing(false);
      setSuccess("Recluso actualizado correctamente");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!confirm("¿Estás seguro de eliminar este recluso?")) return;
    try {
      await deleteRecluso(id);
      router.push("/reclusos");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="text-gray-500">Cargando...</p>;
  if (!recluso && error) return <StatusBox type="error" message={error} />;

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => router.back()}
        className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block font-medium"
      >
        ← Volver
      </button>

      {error && <StatusBox type="error" message={error} />}
      {success && <StatusBox type="success" message={success} />}

      <div className="bg-white rounded-xl shadow-md p-8">
        {editing ? (
          <form onSubmit={handleUpdate} className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Editar Recluso</h1>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delito</label>
              <input
                type="text"
                value={form.delito}
                onChange={(e) => setForm({ ...form, delito: e.target.value })}
                className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
              <select
                value={form.estado}
                onChange={(e) => setForm({ ...form, estado: e.target.value })}
                className="w-full px-3 py-2 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="Activo">Activo</option>
                <option value="Liberado">Liberado</option>
              </select>
            </div>
            <div className="flex space-x-3">
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Guardar
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Recluso #{recluso.id}
            </h1>
            <div className="space-y-3">
              <div>
                <span className="text-sm text-gray-500">Nombre</span>
                <p className="text-lg font-medium text-gray-800">{recluso.nombre}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Delito</span>
                <p className="text-lg text-gray-700">{recluso.delito}</p>
              </div>
              <div>
                <span className="text-sm text-gray-500">Estado</span>
                <p>
                  <span
                    className={`px-3 py-1 text-sm font-medium rounded-full ${
                      recluso.estado === "Activo"
                        ? "bg-green-100 text-green-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {recluso.estado}
                  </span>
                </p>
              </div>
            </div>

            {loggedIn && (
              <div className="flex space-x-3 mt-6 pt-4 border-t">
                <button
                  onClick={() => setEditing(true)}
                  className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                >
                  Editar
                </button>
                {user?.role === "admin" && (
                  <button
                    onClick={handleDelete}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                  >
                    Eliminar
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}