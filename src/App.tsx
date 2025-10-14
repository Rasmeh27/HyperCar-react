import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import VehicleCard from "./components/VehicleCard";
import ReservePage from "./pages/Reserve";
import { api } from "./api/client";
import type { Vehicle } from "./types";
import "./App.css";

export default function App() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);

  useEffect(() => {
    api
      .listVehicles()
      .then(setVehicles)
      .finally(() => setLoading(false));
  }, []);

  const handleReserve = (id: string) => setSelectedVehicleId(id);
  const handleCancel = () => setSelectedVehicleId(null);

  return (
    <div className="min-h-dvh bg-[#0b0b0f] text-white">
      <Navbar />

      {/* Si hay vehículo seleccionado mostramos la pantalla de reserva */}
      {selectedVehicleId ? (
        <ReservePage vehicleId={selectedVehicleId} onCancel={handleCancel} />
      ) : (
        <main>
          <Hero />

          <section className="mx-auto max-w-7xl px-4 md:px-6 pb-20">
            {loading ? (
              <div className="mt-8 text-white/70">Cargando vehículos…</div>
            ) : vehicles.length === 0 ? (
              <div className="mt-8 text-white/70">No hay vehículos disponibles.</div>
            ) : (
              <div className="mt-8 grid gap-6 md:gap-7 md:grid-cols-2">
                {vehicles.map((v) => (
                  <VehicleCard key={v.id} vehicle={v} onReserve={handleReserve} />
                ))}
              </div>
            )}
          </section>
        </main>
      )}
    </div>
  );
}
