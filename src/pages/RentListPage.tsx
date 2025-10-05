// src/pages/RentListPage.tsx
import { useState } from "react";
import Navbar from "../components/topbar";

export default function RentListPage() {
  // Mock opcional: contador de reservas (puedes traerlo del contexto más adelante)
  const [reservationsCount] = useState(0);

  return (
    <>
      {/* NavBar arriba, sin transparencia porque no hay hero */}
      <Navbar brand="RentCarRD" reservationsCount={reservationsCount} transparentOverHero={false} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-slate-900">Vehículos disponibles</h1>
          <p className="text-slate-600">Selecciona el tuyo y continúa con la reserva.</p>
        </header>

        {/* Grid básica de cards de ejemplo (placeholders) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <article key={i} className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="aspect-video bg-slate-100" />
              <div className="p-4">
                <h3 className="text-lg font-medium text-slate-900">Modelo {i}</h3>
                <p className="text-sm text-slate-600">Automático • 5 puertas • A/C</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-emerald-600 font-semibold">$45/día</span>
                  <button className="inline-flex items-center px-3 py-2 rounded-xl text-sm text-white bg-emerald-600 hover:bg-emerald-700">
                    Reservar
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
