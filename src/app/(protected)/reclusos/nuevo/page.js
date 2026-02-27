"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createRecluso } from "@/app/utils/api/getReclusos";
import AuthGuard from "@/components/AuthGuard";
import StatusBox from "@/components/StatusBox";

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
    <div className="max-w-lg mx-auto">
      <button
        onClick={() => router.back()}
        className="text-indigo-600 hover:text-indigo-800 mb-4 inline-block font-medium"
      >
        ← Volver
      </button>

      <div className="bg-white rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Nuevo Recluso</h1>

        {error && <StatusBox type="error" message={error} />}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre</label>
            <input
              type="text"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              required
              className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Nombre completo"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delito</label>
            <input
              type="text"
              value={form.delito}
              onChange={(e) => setForm({ ...form, delito: e.target.value })}
              required
              className="w-full px-3 py-2 border text-gray-700 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Tipo de delito"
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

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
          >
            {loading ? "Guardando..." : "Crear Recluso"}
          </button>
        </form>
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