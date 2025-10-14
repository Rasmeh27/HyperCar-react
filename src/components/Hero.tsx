export default function Hero() {
  return (
    <section className="pt-10 md:pt-14">
      <div className="mx-auto grid max-w-7xl grid-cols-12 items-center gap-8 px-4 md:px-6">
        {/* Texto (7/12) */}
        <div className="col-span-12 md:col-span-7">
          <h1 className="text-3xl leading-tight text-white md:text-4xl md:leading-snug font-extrabold">
            ENCUENTRA TU VEHÍCULO QUE SEA{" "}
            <span className="text-[#00f0ff]">CONFORTABLE PARA TI</span>! DISFRUTA
            LA EXPERIENCIA <span className="text-[#00f0ff]">HYPERCAR</span>!
          </h1>

          <p className="mt-4 text-[#b7b7c2]">
            Súper deportivo en tus manos a un simple clic de:
          </p>

          <div className="mt-6">
            <button className="inline-flex items-center rounded-full bg-[#ff38b5] px-5 py-2.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,56,181,.35)]">
              Reservar
            </button>
          </div>

          <div className="mt-10 text-center md:text-left">
            <p className="text-[#bfbfc9] tracking-wide text-sm">ESCOGE TU VEHÍCULO</p>
            <h2 className="mt-1 text-2xl font-bold text-white">PARA TU VIAJE</h2>
          </div>
        </div>

        {/* Imagen (5/12) */}
        <div className="col-span-12 md:col-span-5">
          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 rounded-3xl blur-3xl bg-[#00f0ff]/10" />
            <img
              src="https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?q=80&w=1600&auto=format&fit=crop"
              alt="Supercar"
              className="relative w-full max-h-[460px] rounded-2xl object-cover shadow-[0_30px_60px_rgba(0,0,0,.6)] aspect-[5/3]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
