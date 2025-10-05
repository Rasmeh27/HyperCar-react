// src/App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RentListPage from "./pages/RentListPage";

// Stubs temporales
function CatalogoPage() { return <div className="p-6">Catálogo</div>; }
function MisReservasPage() { return <div className="p-6">Mis Reservas</div>; }
function OfertasPage() { return <div className="p-6">Ofertas</div>; }
function ContactoPage() { return <div className="p-6">Contacto</div>; }
function BuscarPage() { return <div className="p-6">Buscar</div>; }
function CheckoutPage() { return <div className="p-6">Checkout</div>; }
function LoginPage() { return <div className="p-6">Login</div>; }
function NotFound() { return <div className="p-6">Página no encontrada</div>; }

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<RentListPage />} />
        <Route path="/catalogo" element={<CatalogoPage />} />
        <Route path="/mis-reservas" element={<MisReservasPage />} />
        <Route path="/ofertas" element={<OfertasPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/buscar" element={<BuscarPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
