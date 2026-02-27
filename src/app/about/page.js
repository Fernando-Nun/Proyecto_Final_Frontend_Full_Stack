export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Acerca del Proyecto</h1>

      <div className="bg-white rounded-xl shadow-md p-8 space-y-6">
        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Descripción</h2>
          <p className="text-gray-600">
            Sistema de Gestión de Reclusos. Aplicación Full Stack que permite administrar
            registros de reclusos con autenticación JWT, roles de usuario, y conexión a
            base de datos PostgreSQL.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Tecnologías</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="font-medium text-gray-700">Backend</h3>
              <ul className="text-gray-600 text-sm list-disc list-inside">
                <li>Node.js + Express</li>
                <li>PostgreSQL</li>
                <li>JWT (jsonwebtoken)</li>
                <li>bcryptjs</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Frontend</h3>
              <ul className="text-gray-600 text-sm list-disc list-inside">
                <li>Next.js (React)</li>
                <li>Tailwind CSS</li>
                <li>API REST</li>
                <li>Open-Meteo API</li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Funcionalidades</h2>
          <ul className="text-gray-600 list-disc list-inside space-y-1">
            <li>CRUD completo de reclusos</li>
            <li>Autenticación con JWT</li>
            <li>Roles de usuario (admin / user)</li>
            <li>Paginación en listados</li>
            <li>Integración con API externa de clima</li>
            <li>Interfaz responsiva</li>
          </ul>
        </section>
      </div>
    </div>
  );
}