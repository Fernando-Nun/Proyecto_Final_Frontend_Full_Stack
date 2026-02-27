"use client";

import { HiInformationCircle, HiCode, HiCog, HiServer, HiDesktopComputer, HiDatabase, HiLockClosed, HiUsers, HiViewList, HiCloud, HiDeviceMobile, HiCheckCircle } from "react-icons/hi";

export default function AboutPage() {
  const backendTech = [
    { name: "Node.js + Express", icon: <HiServer className="text-emerald-500" /> },
    { name: "PostgreSQL", icon: <HiDatabase className="text-blue-500" /> },
    { name: "JWT (jsonwebtoken)", icon: <HiLockClosed className="text-amber-500" /> },
    { name: "bcryptjs", icon: <HiCog className="text-gray-500" /> },
  ];

  const frontendTech = [
    { name: "Next.js (React)", icon: <HiDesktopComputer className="text-gray-800" /> },
    { name: "Tailwind CSS", icon: <HiCode className="text-sky-500" /> },
    { name: "API REST", icon: <HiCloud className="text-indigo-500" /> },
    { name: "Open-Meteo API", icon: <HiCloud className="text-teal-500" /> },
  ];

  const features = [
    { name: "CRUD completo de reclusos", icon: <HiViewList /> },
    { name: "Autenticaci\u00f3n con JWT", icon: <HiLockClosed /> },
    { name: "Roles de usuario (admin / user)", icon: <HiUsers /> },
    { name: "Paginaci\u00f3n en listados", icon: <HiViewList /> },
    { name: "Integraci\u00f3n con API externa de clima", icon: <HiCloud /> },
    { name: "Interfaz responsiva", icon: <HiDeviceMobile /> },
  ];

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-3 rounded-xl bg-indigo-100">
            <HiInformationCircle className="text-2xl text-indigo-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">Acerca del Proyecto</h1>
        </div>
        <p className="text-gray-500 ml-14">{"Informaci\u00f3n sobre el sistema y sus tecnolog\u00edas"}</p>
      </div>

      <div className="space-y-6">
        <div className="glass-card rounded-2xl shadow-lg p-8 border border-gray-100 card-hover">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-violet-100">
              <HiInformationCircle className="text-xl text-violet-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{"Descripci\u00f3n"}</h2>
          </div>
          <p className="text-gray-600 leading-relaxed pl-11">
            {"Sistema de Gesti\u00f3n de Reclusos. Aplicaci\u00f3n Full Stack que permite administrar registros de reclusos con autenticaci\u00f3n JWT, roles de usuario, y conexi\u00f3n a base de datos PostgreSQL."}
          </p>
        </div>

        <div className="glass-card rounded-2xl shadow-lg p-8 border border-gray-100 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-sky-100">
              <HiCode className="text-xl text-sky-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">{"Tecnolog\u00edas"}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <HiServer className="text-emerald-500" />
                Backend
              </h3>
              <div className="space-y-2">
                {backendTech.map((tech) => (
                  <div key={tech.name} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                    <span className="text-lg">{tech.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <HiDesktopComputer className="text-indigo-500" />
                Frontend
              </h3>
              <div className="space-y-2">
                {frontendTech.map((tech) => (
                  <div key={tech.name} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                    <span className="text-lg">{tech.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-2xl shadow-lg p-8 border border-gray-100 card-hover">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-lg bg-emerald-100">
              <HiCog className="text-xl text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-gray-800">Funcionalidades</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {features.map((feature) => (
              <div key={feature.name} className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                <HiCheckCircle className="text-emerald-500 text-lg flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700">{feature.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
