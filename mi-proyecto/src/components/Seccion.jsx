import { useState } from "react";

export default function Seccion({ titulo, children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="bg-white rounded-xl shadow p-4 mb-6">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left font-bold text-lg flex justify-between"
      >
        {titulo}
        <span>{open ? "▲" : "▼"}</span>
      </button>

      {open && <div className="mt-4">{children}</div>}
    </div>
  );
}