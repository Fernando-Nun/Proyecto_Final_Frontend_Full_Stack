"use client";

import { useEffect, useState } from "react";
import { API_URL } from "@/config";
import StatusBox from "@/components/StatusBox";
import Link from "next/link";
import { HiServer, HiCloud, HiLightningBolt, HiUsers, HiLogin, HiInformationCircle, HiArrowRight, HiCheckCircle, HiXCircle } from "react-icons/hi";
import { WiThermometer, WiStrongWind, WiHumidity } from "react-icons/wi";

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
    <div className="animate-fade-in">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
          {"Sistema de Gesti\u00f3n de Reclusos"}
        </h1>
        <p className="text-lg text-gray-500">Panel principal de control y monitoreo</p>
      </div>

      {error && <StatusBox type="error" message={error} />}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="glass-card rounded-2xl shadow-lg p-6 card-hover border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-xl ${backendStatus === "Conectado" ? "bg-emerald-100" : "bg-red-100"}`}>
              <HiServer className={`text-2xl ${backendStatus === "Conectado" ? "text-emerald-600" : "text-red-600"}`} />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Estado del Backend</h2>
          </div>
          <div className="flex items-center gap-2 mb-2">
            {backendStatus === "Conectado" ? (
              <HiCheckCircle className="text-emerald-500 text-xl" />
            ) : backendStatus ? (
              <HiXCircle className="text-red-500 text-xl" />
            ) : null}
            <p className={`text-2xl font-bold ${backendStatus === "Conectado" ? "text-emerald-600" : backendStatus ? "text-red-600" : "text-gray-400"}`}>
              {backendStatus || "Verificando..."}
            </p>
          </div>
          <div className="flex items-center gap-1.5 mt-3">
            <div className={`w-2 h-2 rounded-full ${backendStatus === "Conectado" ? "bg-emerald-500 animate-pulse-slow" : "bg-red-500"}`}></div>
            <p className="text-sm text-gray-500">Base de datos PostgreSQL</p>
          </div>
        </div>

        <div className="glass-card rounded-2xl shadow-lg p-6 card-hover border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-sky-100">
              <HiCloud className="text-2xl text-sky-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">Clima Actual</h2>
          </div>
          {weather ? (
            <div className="space-y-3">
              <div className="flex items-end gap-2">
                <span className="text-4xl font-bold text-sky-600">{weather.temperature_2m}°C</span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                  <WiStrongWind className="text-gray-500 text-xl" />
                  <div>
                    <p className="text-xs text-gray-400">Viento</p>
                    <p className="text-sm font-semibold text-gray-700">{weather.wind_speed_10m} km/h</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                  <WiHumidity className="text-gray-500 text-xl" />
                  <div>
                    <p className="text-xs text-gray-400">Humedad</p>
                    <p className="text-sm font-semibold text-gray-700">{weather.relative_humidity_2m}%</p>
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 inline-block"></span>
                Santo Domingo, RD
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="h-10 bg-gray-100 rounded-lg animate-pulse"></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="h-14 bg-gray-100 rounded-lg animate-pulse"></div>
                <div className="h-14 bg-gray-100 rounded-lg animate-pulse"></div>
              </div>
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl shadow-lg p-6 card-hover border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-xl bg-indigo-100">
              <HiLightningBolt className="text-2xl text-indigo-600" />
            </div>
            <h2 className="text-lg font-bold text-gray-800">{"Accesos R\u00e1pidos"}</h2>
          </div>
          <div className="space-y-2">
            <Link href="/reclusos" className="group flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 transition-all duration-200">
              <div className="flex items-center gap-3">
                <HiUsers className="text-indigo-500 text-lg" />
                <span className="font-medium text-gray-700 group-hover:text-indigo-700">Ver Reclusos</span>
              </div>
              <HiArrowRight className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
            </Link>
            <Link href="/login" className="group flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 transition-all duration-200">
              <div className="flex items-center gap-3">
                <HiLogin className="text-indigo-500 text-lg" />
                <span className="font-medium text-gray-700 group-hover:text-indigo-700">{"Iniciar Sesi\u00f3n"}</span>
              </div>
              <HiArrowRight className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
            </Link>
            <Link href="/about" className="group flex items-center justify-between p-3 rounded-xl hover:bg-indigo-50 transition-all duration-200">
              <div className="flex items-center gap-3">
                <HiInformationCircle className="text-indigo-500 text-lg" />
                <span className="font-medium text-gray-700 group-hover:text-indigo-700">Acerca del Proyecto</span>
              </div>
              <HiArrowRight className="text-gray-300 group-hover:text-indigo-500 transition-colors" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
