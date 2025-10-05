// src/components/Navbar.tsx
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  CarFront,
  Menu,
  X,
  Search,
  CalendarClock,
  User,
  Globe,
  DollarSign,
} from "lucide-react";

type NavItem = { label: string; to: string };
type Props = {
  brand?: string;
  reservationsCount?: number;
  transparentOverHero?: boolean; // si está sobre un hero con imagen
};

const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", to: "/" },
  { label: "Catálogo", to: "/catalogo" },
  { label: "Reservas", to: "/mis-reservas" },
  { label: "Ofertas", to: "/ofertas" },
  { label: "Contacto", to: "/contacto" },
];

export default function Navbar({
  brand = "RentCarRD",
  reservationsCount = 0,
  transparentOverHero = true,
}: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Cambia el estilo al hacer scroll
  useEffect(() => {
    if (!transparentOverHero) return;
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparentOverHero]);

  // Cierra el menú al cambiar de tamaño
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const baseBg =
    transparentOverHero && !scrolled
      ? "bg-transparent"
      : "bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70 shadow-sm";

  const linkBase =
    "px-3 py-2 rounded-xl text-sm font-medium transition-colors";
  const linkActive = "text-emerald-600 bg-emerald-50";
  const linkIdle =
    "text-slate-700 hover:text-emerald-700 hover:bg-slate-50";

  return (
    <header className={`sticky top-0 z-50 ${baseBg}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <NavLink to="/" className="flex items-center gap-2 group">
              <div className="h-9 w-9 grid place-items-center rounded-2xl bg-emerald-600 text-white">
                <CarFront className="h-5 w-5" />
              </div>
              <span
                className={`text-lg font-semibold ${
                  transparentOverHero && !scrolled
                    ? "text-white drop-shadow"
                    : "text-slate-900"
                }`}
              >
                {brand}
              </span>
            </NavLink>
          </div>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  [
                    linkBase,
                    isActive ? linkActive : linkIdle,
                    transparentOverHero && !scrolled
                      ? "text-white/90 hover:text-white hover:bg-white/10"
                      : "",
                  ].join(" ")
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          {/* Right actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Idioma / Moneda (mock) */}
            <button
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm transition
              ${transparentOverHero && !scrolled
                  ? "text-white/90 hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-50"}`}
              aria-label="Idioma"
            >
              <Globe className="h-4 w-4" />
              ES
            </button>
            <button
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-sm transition
              ${transparentOverHero && !scrolled
                  ? "text-white/90 hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-50"}`}
              aria-label="Moneda"
            >
              <DollarSign className="h-4 w-4" />
              USD
            </button>

            {/* Buscar (placeholder) */}
            <NavLink
              to="/buscar"
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition
              ${transparentOverHero && !scrolled
                  ? "text-white/90 hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-50"}`}
            >
              <Search className="h-4 w-4" />
              Buscar
            </NavLink>

            {/* Reservas */}
            <NavLink
              to="/checkout"
              className="relative inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-white bg-emerald-600 hover:bg-emerald-700 transition"
            >
              <CalendarClock className="h-4 w-4" />
              Reservar
              {reservationsCount > 0 && (
                <span className="absolute -top-1 -right-1 grid place-items-center text-[11px] min-w-5 h-5 px-1 rounded-full bg-rose-600 text-white">
                  {reservationsCount > 99 ? "99+" : reservationsCount}
                </span>
              )}
            </NavLink>

            {/* Perfil / Login (mock) */}
            <NavLink
              to="/login"
              className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition
              ${transparentOverHero && !scrolled
                  ? "text-white/90 hover:bg-white/10"
                  : "text-slate-700 hover:bg-slate-50"}`}
            >
              <User className="h-4 w-4" />
              Entrar
            </NavLink>
          </div>

          {/* Mobile toggle */}
          <button
            className={`lg:hidden inline-flex items-center justify-center rounded-xl p-2
              ${transparentOverHero && !scrolled
                ? "text-white hover:bg-white/10"
                : "text-slate-700 hover:bg-slate-100"}`}
            onClick={() => setIsOpen((v) => !v)}
            aria-label="Abrir menú"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="pb-3 pt-2 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  [
                    "block px-3 py-2 rounded-xl text-base",
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-slate-700 hover:bg-slate-50",
                  ].join(" ")
                }
                end={item.to === "/"}
              >
                {item.label}
              </NavLink>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-2 px-1">
              <NavLink
                to="/buscar"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm border border-slate-200 hover:bg-slate-50"
              >
                <Search className="h-4 w-4" />
                Buscar
              </NavLink>
              <NavLink
                to="/checkout"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-white bg-emerald-600 hover:bg-emerald-700"
              >
                <CalendarClock className="h-4 w-4" />
                Reservar
              </NavLink>
              <button
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-sm border border-slate-200 hover:bg-slate-50"
                aria-label="Idioma"
              >
                <Globe className="h-4 w-4" />
                ES
              </button>
              <button
                className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-sm border border-slate-200 hover:bg-slate-50"
                aria-label="Moneda"
              >
                <DollarSign className="h-4 w-4" />
                USD
              </button>
              <NavLink
                to="/login"
                onClick={() => setIsOpen(false)}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm border border-slate-200 hover:bg-slate-50"
              >
                <User className="h-4 w-4" />
                Entrar
              </NavLink>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
