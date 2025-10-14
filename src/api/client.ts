/**
 * ÚNICO punto de conexiones. Nosotros solo usamos estas funciones.
 * reemplaza el mock por llamadas reales (fetch/axios).
 */
import type { Vehicle, Employee, Client } from "../types";

const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

export const api = {
  async listVehicles(): Promise<Vehicle[]> {
    const { vehicles } = await import("../data/vehicle");
    await delay(150);
    return vehicles;
  },
  async getVehicleById(id: string): Promise<Vehicle | undefined> {
    const { vehicles } = await import("../data/vehicle");
    await delay(150);
    return vehicles.find(v => v.id === id);
  },
  async listEmployees(): Promise<Employee[]> {
    const { employees } = await import("../data/people");
    await delay(100);
    return employees;
  },
  async listClients(): Promise<Client[]> {
    const { clients } = await import("../data/people");
    await delay(100);
    return clients;
  },
  async createReservation(payload: {
    employeeId: string;
    clientId: string;
    vehicleId: string;
    startDate: string;  // ISO
    endDate: string;    // ISO
    days: number;
    totalUSD: number;
    comment?: string;
  }): Promise<{ id: string }> {
    console.log("createReservation (stub)", payload);
    await delay(300);
    return { id: crypto.randomUUID() };
  },
};
