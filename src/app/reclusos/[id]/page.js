"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getReclusoById, deleteRecluso, updateRecluso } from "@/app/utils/api/getReclusos";
import { isAuthenticated, getUserFromToken } from "@/lib/auth";
import StatusBox from "@/components/StatusBox";
import { HiArrowLeft, HiPencil, HiTrash, HiSave, HiX, HiUser, HiDocumentText, HiStatusOnline, HiIdentification } from "react-icons/hi";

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
    if (!confirm("\u00bfEst\u00e1s seguro de eliminar este recluso?")) return;
    try {
      await deleteRecluso(id);
      router.push("/reclusos");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto animate-fade-in">
        <div className="glass-card rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="space-y-4">
            <div className="h-8 bg-gray-200 rounded-lg w-1/3 animate-pulse"></div>
            <div className="space-y-3">
              <div className="h-5 bg-gray-100 rounded-lg w-2/3 animate-pulse"></div>
              <div className="h-5 bg-gray-100 rounded-lg w-1/2 animate-pulse"></div>
              <div className="h-5 bg-gray-100 rounded-lg w-1/4 animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!recluso && error) return <StatusBox type="error" message={error} />;

  return (
    <div className="max-w-2xl mx-auto animate-fade-in">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-6 font-medium transition-colors group"
      >
        <HiArrowLeft className="text-lg group-hover:-translate-x-1 transition-transform" />
        Volver al listado
      </button>

      {error && <StatusBox type="error" message={error} />}
      {success && <StatusBox type="success" message={success} />}

      <div className="glass-card rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="gradient-bg px-8 py-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-white text-2xl font-bold uppercase">
              {recluso?.nombre?.[0] || "?"}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">
                {editing ? "Editar Recluso" : recluso?.nombre}
              </h1>
              <p className="text-white/70 text-sm flex items-center gap-1.5">
                <HiIdentification className="text-base" />
                ID: {recluso?.id}
              </p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {editing ? (
            <form onSubmit={handleUpdate} className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <HiUser className="text-gray-400" />
                  Nombre
                </label>
                <input
                  type="text"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white input-focus transition-all"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <HiDocumentText className="text-gray-400" />
                  Delito
                </label>
                <input
                  type="text"
                  value={form.delito}
                  onChange={(e) => setForm({ ...form, delito: e.target.value })}
                  className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white input-focus transition-all"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <HiStatusOnline className="text-gray-400" />
                  Estado
                </label>
                <select
                  value={form.estado}
                  onChange={(e) => setForm({ ...form, estado: e.target.value })}
                  className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white input-focus transition-all"
                >
                  <option value="Activo">Activo</option>
                  <option value="Liberado">Liberado</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  className="flex items-center gap-2 gradient-bg hover:opacity-90 text-white px-6 py-2.5 rounded-xl font-semibold transition-all shadow-md"
                >
                  <HiSave className="text-lg" />
                  Guardar
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-6 py-2.5 rounded-xl font-semibold transition-all"
                >
                  <HiX className="text-lg" />
                  Cancelar
                </button>
              </div>
            </form>
          ) : (
            <>
              <div className="space-y-5">
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-2 rounded-lg bg-indigo-100">
                    <HiUser className="text-indigo-600 text-lg" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Nombre</span>
                    <p className="text-lg font-semibold text-gray-800 mt-0.5">{recluso.nombre}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-2 rounded-lg bg-amber-100">
                    <HiDocumentText className="text-amber-600 text-lg" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Delito</span>
                    <p className="text-lg text-gray-700 mt-0.5">{recluso.delito}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl">
                  <div className="p-2 rounded-lg bg-emerald-100">
                    <HiStatusOnline className="text-emerald-600 text-lg" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Estado</span>
                    <p className="mt-1">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 text-sm font-semibold rounded-full ${
                          recluso.estado === "Activo"
                            ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                            : "bg-gray-100 text-gray-600 border border-gray-200"
                        }`}
                      >
                        <span className={`w-2 h-2 rounded-full ${recluso.estado === "Activo" ? "bg-emerald-500" : "bg-gray-400"}`}></span>
                        {recluso.estado}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {loggedIn && (
                <div className="flex gap-3 mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
                  >
                    <HiPencil className="text-lg" />
                    Editar
                  </button>
                  {user?.role === "admin" && (
                    <button
                      onClick={handleDelete}
                      className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-5 py-2.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg"
                    >
                      <HiTrash className="text-lg" />
                      Eliminar
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
