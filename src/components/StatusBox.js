"use client";

export default function StatusBox({ type = "info", message }) {
  if (!message) return null;

  const colors = {
    success: "bg-green-100 border-green-400 text-green-800",
    error: "bg-red-100 border-red-400 text-red-800",
    info: "bg-blue-100 border-blue-400 text-blue-800",
    warning: "bg-yellow-100 border-yellow-400 text-yellow-800",
  };

  return (
    <div className={`border rounded-lg px-4 py-3 mb-4 ${colors[type] || colors.info}`}>
      {message}
    </div>
  );
}