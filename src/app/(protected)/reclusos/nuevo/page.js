"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createRecluso } from "@/app/utils/api/getReclusos";
import AuthGuard from "@/components/AuthGuard";
import StatusBox from "@/components/StatusBox";
import { HiArrowLeft, HiUserAdd, HiUser, HiDocumentText, HiStatusOnline } from "react-icons/hi";

function NuevoReclusoForm() {
  const router = useRouter();
  const [form, setForm] = useState({ nombre: "", delito: "", estado: "Activo" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await createRecluso(form);
      router.push("/reclusos");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto animate-fade-in">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 mb-6 font-medium transition-colors group"
      >
        <HiArrowLeft className="text-lg group-hover:-translate-x-1 transition-transform" />
        Volver al listado
      </button>

      <div className="glass-card rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="gradient-bg px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-white/20">
              <HiUserAdd className="text-white text-2xl" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Nuevo Recluso</h1>
              <p className="text-white/70 text-sm">Registrar un nuevo recluso en el sistema</p>
            </div>
          </div>
        </div>

        <div className="p-8">
          {error && <StatusBox type="error" message={error} />}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <HiUser className="text-gray-400" />
                Nombre
              </label>
              <input
                type="text"
                value={form.nombre}
                onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                required
                className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white input-focus transition-all"
                placeholder="Nombre completo"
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
                required
                className="w-full px-4 py-3 text-gray-700 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:bg-white input-focus transition-all"
                placeholder="Tipo de delito"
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

            <button
              type="submit"
              disabled={loading}
              className="w-full gradient-bg hover:opacity-90 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 disabled:opacity-50 shadow-lg hover:shadow-xl flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Guardando...
                </>
              ) : (
                <>
                  <HiUserAdd className="text-lg" />
                  Crear Recluso
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function NuevoReclusoPage() {
  return (
    <AuthGuard>
      <NuevoReclusoForm />
    </AuthGuard>
  );
}
