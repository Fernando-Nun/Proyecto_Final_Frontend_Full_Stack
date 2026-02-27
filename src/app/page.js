"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/config";
import StatusBox from "@/components/StatusBox";

export default function HomePage() {
  const [weather, setWeather] = useState(null);
  const [backendStatus, setBackendStatus] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/health/db`)
      .then((r) => r.json())
      .then((data) => setBackendStatus(data.ok ? "Conectado" : "Error"))
      .catch(() => setBackendStatus("No disponible"));

    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=18.47&longitude=-69.90&current=temperature_2m,wind_speed_10m,relative_humidity_2m&timezone=America%2FSanto_Domingo"
    )
      .then((r) => r.json())
      .then((data) => setWeather(data.current))
      .catch(() => setError("No se pudo cargar el clima"));
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Sistema de Gestión de Reclusos
      </h1>

      {error && <StatusBox type="error" message={error} />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Estado del Backend</h2>
          <p className={`text-2xl font-bold ${backendStatus === "Conectado" ? "text-green-600" : "text-red-600"}`}>
            {backendStatus || "Verificando..."}
          </p>
          <p className="text-sm text-gray-500 mt-1">Base de datos PostgreSQL</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">API Externa - Clima</h2>
          {weather ? (
            <div>
              <p className="text-2xl font-bold text-blue-600">
                {weather.temperature_2m}°C
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Viento: {weather.wind_speed_10m} km/h
              </p>
              <p className="text-sm text-gray-500">
                Humedad: {weather.relative_humidity_2m}%
              </p>
              <p className="text-xs text-gray-400 mt-2">Santo Domingo, RD</p>
            </div>
          ) : (
            <p className="text-gray-400">Cargando...</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Accesos Rápidos</h2>
          <div className="space-y-2">
            <a href="/reclusos" className="block text-indigo-600 hover:text-indigo-800 font-medium">
              → Ver Reclusos
            </a>
            <a href="/login" className="block text-indigo-600 hover:text-indigo-800 font-medium">
              → Iniciar Sesión
            </a>
            <a href="/about" className="block text-indigo-600 hover:text-indigo-800 font-medium">
              → Acerca del Proyecto
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}