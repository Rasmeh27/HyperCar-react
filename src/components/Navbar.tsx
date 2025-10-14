export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b0f]/80 backdrop-blur">
      <nav className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-tr from-[#ff38b5] to-[#00f0ff]" />
            <span className="font-semibold tracking-wide text-white">
              HYPERCARS <span className="text-[#00f0ff]">RENTCAR</span>
            </span>
          </div>

          {/* Links */}
          <ul className="hidden md:flex items-center gap-6 text-sm text-[#bfbfc9]">
            {["Home","Services","How it works","Blogs","FAQs","Contact"].map(i=>(
              <li key={i} className="hover:text-white/90">{i}</li>
            ))}
          </ul>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button className="inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:border-white/30">
              Iniciar sesión
            </button>
            <button className="inline-flex items-center rounded-full bg-[#ff38b5] px-4 py-2 text-sm font-semibold text-black shadow-[0_0_24px_rgba(255,56,181,.35)]">
              Registrarse
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
