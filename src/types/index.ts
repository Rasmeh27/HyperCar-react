export type Vehicle = {
  id: string;
  code: string;                 // p.ej. "GTR-R35-2025"
  name: string;
  engine: string;
  seats: number;
  fuel: "Gasolina" | "Diésel" | "Híbrido" | "Eléctrico";
  pricePerDayUSD: number;
  image: string;
  year?: number;
  transmission?: string;
  hp?: number;
};

export type Employee = { id: string; name: string };
export type Client = { id: string; name: string };
