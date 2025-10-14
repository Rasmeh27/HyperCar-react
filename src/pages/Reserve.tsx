import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import type { Client, Employee, Vehicle } from "../types";

/**
 * Opciones de uso:
 *  - <ReservePage vehicleId="gtr-1" onCancel={...} />
 *  - Con react-router: lee el id desde la URL y pásalo como prop.
 */
export default function ReservePage({
  vehicleId,
  onCancel,
}: {
  vehicleId: string;
  onCancel?: () => void;
}) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [clients, setClients] = useState<Client[]>([]);

  // Form state
  const [employeeId, setEmployeeId] = useState("");
  const [clientId, setClientId] = useState("");
  const [startDate, setStartDate] = useState("");   // YYYY-MM-DD
  const [endDate, setEndDate] = useState("");       // YYYY-MM-DD
  const [daysInput, setDaysInput] = useState<number | "">("");
  const [comment, setComment] = useState("");

  useEffect(() => {
    api.getVehicleById(vehicleId).then(v => v && setVehicle(v));
    api.listEmployees().then(setEmployees);
    api.listClients().then(setClients);
  }, [vehicleId]);

  // Días calculados desde fechas
  const daysFromDates = useMemo(() => {
    if (!startDate || !endDate) return 0;
    const s = new Date(startDate + "T00:00:00");
    const e = new Date(endDate + "T00:00:00");
    const diff = Math.ceil((e.getTime() - s.getTime()) / 86400000);
    // si end <= start, forzamos mínimo 1 día
    return Math.max(1, diff || 1);
  }, [startDate, endDate]);

  // Días efectivos: si el usuario escribió cantidad, usamos eso; si no, usamos fechas
  const days = useMemo(() => {
    const d = typeof daysInput === "number" ? daysInput : 0;
    return d > 0 ? d : daysFromDates;
  }, [daysInput, daysFromDates]);

  const totalUSD = useMemo(() => {
    if (!vehicle) return 0;
    return (days || 0) * vehicle.pricePerDayUSD;
  }, [vehicle, days]);

  const submit = async () => {
    if (!vehicle) return;
    if (!employeeId || !clientId || !startDate || !endDate || !days) {
      alert("Completa los campos requeridos (empleado, cliente, fechas y cantidad de días).");
      return;
    }
    const res = await api.createReservation({
      employeeId,
      clientId,
      vehicleId: vehicle.id,
      startDate,
      endDate,
      days,
      totalUSD,
      comment: comment.trim() || undefined,
    });
    alert(`Reserva creada (stub). ID: ${res.id}`);
  };

  if (!vehicle) {
    return (
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 text-white">
        Cargando vehículo…
      </div>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 md:px-6 py-10 text-white">
      <h1 className="text-2xl md:text-3xl font-bold">{vehicle.name}</h1>

      <div className="mt-8 grid grid-cols-12 gap-8">
        {/* Formulario */}
        <div className="col-span-12 md:col-span-6 lg:col-span-5">
          <div className="space-y-5">
            {/* Empleado */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Empleado</label>
              <select
                className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                value={employeeId}
                onChange={(e) => setEmployeeId(e.target.value)}
              >
                <option value="">Selecciona un empleado</option>
                {employees.map(e => (
                  <option key={e.id} value={e.id}>{e.name}</option>
                ))}
              </select>
            </div>

            {/* Cliente */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Cliente</label>
              <select
                className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                value={clientId}
                onChange={(e) => setClientId(e.target.value)}
              >
                <option value="">Selecciona un cliente</option>
                {clients.map(c => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Fecha de devolución */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm text-white/90">Fecha de renta</label>
                <input
                  type="date"
                  className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-white/90">Fecha de devolución</label>
                <input
                    type="date"
                    className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            {/* Cantidad de días */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Cantidad de días</label>
              <input
                type="number"
                min={1}
                placeholder={daysFromDates ? `${daysFromDates}` : "1"}
                className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                value={daysInput}
                onChange={(e) => {
                  const val = e.target.value;
                  setDaysInput(val === "" ? "" : Math.max(1, Number(val)));
                }}
              />
              <p className="mt-1 text-xs text-white/60">
                Si lo dejas vacío, se calcula automáticamente con las fechas.
              </p>
            </div>

            {/* Vehículo (código) */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Vehículo</label>
              <input
                readOnly
                value={`${vehicle.code}`}
                className="w-full rounded-lg border border-white/15 bg-[#0f0f12] px-3 py-2 text-sm text-white/80"
              />
            </div>

            {/* Monto total (precio × días) */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Monto por la renta</label>
              <div className="flex items-center justify-between rounded-lg border border-white/15 bg-[#0f0f12] px-3 py-2">
                <span className="text-sm text-white/70">
                  ${vehicle.pricePerDayUSD} <span className="text-white/50">/día</span>
                  {days > 0 && (
                    <span className="ml-2 text-white/50">× {days} día(s)</span>
                  )}
                </span>
                <span className="text-base font-semibold">
                  ${totalUSD.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Comentario */}
            <div>
              <label className="mb-1 block text-sm text-white/90">Comentario (opcional)</label>
              <textarea
                rows={3}
                className="w-full rounded-lg border border-white/15 bg-[#151518] px-3 py-2 text-sm outline-none focus:border-[#00f0ff]"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Notas adicionales…"
              />
            </div>

            {/* Acciones */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={onCancel}
                className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:border-white/30"
              >
                Cancelar
              </button>
              <button
                onClick={submit}
                className="inline-flex items-center rounded-full bg-[#00f0ff] px-5 py-2 text-sm font-semibold text-black shadow-[0_0_22px_rgba(0,240,255,.35)]"
              >
                Reservar
              </button>
            </div>
          </div>
        </div>

        {/* Imagen + Especificaciones */}
        <div className="col-span-12 md:col-span-6 lg:col-span-7">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 rounded-3xl blur-3xl bg-[#00f0ff]/10" />
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="relative w-full max-h-[420px] rounded-2xl object-contain bg-[#0f0f12] shadow-[0_30px_60px_rgba(0,0,0,.6)]"
            />
          </div>

          <div className="mt-6">
            <h3 className="text-white font-semibold">
              Especificaciones del vehículo
            </h3>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Spec label="Código" value={vehicle.code} />
              <Spec label="Año" value={vehicle.year ?? "—"} />
              <Spec label="Motor" value={vehicle.engine} />
              <Spec label="Transmisión" value={vehicle.transmission ?? "—"} />
              <Spec label="Potencia" value={vehicle.hp ? `${vehicle.hp} hp` : "—"} />
              <Spec label="Capacidad" value={`${vehicle.seats} pasajeros`} />
              <Spec label="Combustible" value={vehicle.fuel} />
              <Spec label="Tarifa" value={`$${vehicle.pricePerDayUSD} / día`} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Spec({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#121217] px-4 py-3">
      <div className="text-xs text-white/50">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  );
}
