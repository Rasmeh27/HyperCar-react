import type { Vehicle } from "../types";

type Props = {
  vehicle: Vehicle;
  onReserve?: (id: string) => void;
};

export default function VehicleCard({ vehicle, onReserve }: Props) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#1A0D1E] to-[#160B20] shadow-[0_8px_30px_rgba(0,0,0,.25)]">
      <div className="grid md:grid-cols-[1.4fr_1fr]">
        {/* Lado texto */}
        <div className="p-6 md:p-7">
          <h3 className="text-xl font-semibold text-white">{vehicle.name}</h3>

          <ul className="mt-3 grid gap-1 text-sm text-[#bfbfc9]">
            <li>
              <span className="mr-2 rounded-full bg-[#201737]/70 px-2 py-1 text-xs text-[#bfbfc9]">Motor</span>
              {vehicle.engine}
            </li>
            <li>
              <span className="mr-2 rounded-full bg-[#201737]/70 px-2 py-1 text-xs text-[#bfbfc9]">Capacidad</span>
              {vehicle.seats} pasajeros
            </li>
            <li>
              <span className="mr-2 rounded-full bg-[#201737]/70 px-2 py-1 text-xs text-[#bfbfc9]">Combustible</span>
              {vehicle.fuel}
            </li>
          </ul>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm">
              <div className="text-[#bfbfc9]">Desde</div>
              <div className="font-semibold text-white">
                ${vehicle.pricePerDayUSD} <span className="font-normal text-[#bfbfc9]">por día</span>
              </div>
            </div>

            <button
              className="inline-flex items-center rounded-full bg-[#ff38b5] px-4 py-2 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,56,181,.35)]"
              onClick={() => onReserve?.(vehicle.id)}
            >
              Reservar
            </button>
          </div>
        </div>

        {/* Lado imagen */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 to-fuchsia-900/30" />
          <img
            src={vehicle.image}
            alt={vehicle.name}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </article>
  );
}
