import { Bus, Truck, ShieldCheck, Container, Home, Boxes } from "lucide-react";

// Single source of truth.
// type "fixed" = a category holding specific vehicles (each instantly bookable).
// type "quote" = request a quote (custom pricing).
// hideFromHome = keep out of the home grid (still reachable via link or /quote).
// specialQuoteId = a related custom quote offered from a category page.
// Replace the sample vehicles and prices below with Maxwell's real fleet.
export const services = [
  {
    id: "hiace",
    name: "Hiace Buses",
    type: "fixed",
    icon: Bus,
    desc: "Comfortable buses for group travel and charter.",
    vehicles: [
      { id: "hiace-standard", name: "Hiace Standard", basePrice: 45000, deposit: 15000, unit: "day", desc: "14 seater, great for group travel." },
      { id: "hiace-luxury",   name: "Hiace Luxury",   basePrice: 65000, deposit: 20000, unit: "day", desc: "Air conditioned, extra comfort." },
    ],
  },
  {
    id: "trucks",
    name: "Trucks",
    type: "fixed",
    icon: Truck,
    desc: "Container trucks for goods, any distance.",
    vehicles: [
      { id: "truck-small",  name: "Small Container Truck", basePrice: 60000,  deposit: 20000, unit: "trip", desc: "For light to medium loads." },
      { id: "truck-large",  name: "Large Container Truck", basePrice: 90000,  deposit: 30000, unit: "trip", desc: "For heavy or bulky goods." },
      { id: "flatbed",      name: "Flatbed Trailer",       basePrice: 130000, deposit: 45000, unit: "trip", desc: "For oversized cargo." },
    ],
  },
  {
    id: "escort",
    name: "Escort Vehicles",
    type: "fixed",
    icon: ShieldCheck,
    desc: "Security escort for interstate journeys.",
    specialQuoteId: "special-escort",
    vehicles: [
      { id: "prado",        name: "Toyota Prado",     basePrice: 80000,  deposit: 25000, unit: "route", desc: "Rugged SUV escort." },
      { id: "escalade",     name: "Cadillac Escalade", basePrice: 120000, deposit: 40000, unit: "route", desc: "Premium SUV escort." },
      { id: "hilux-siren",  name: "Hilux with Siren", basePrice: 90000,  deposit: 30000, unit: "route", desc: "Patrol truck with siren and lights." },
      { id: "security-bus", name: "Security Bus",     basePrice: 70000,  deposit: 20000, unit: "route", desc: "Carries the armed escort team." },
    ],
  },
  { id: "special-escort", name: "Special Escort",           type: "quote", icon: ShieldCheck, hideFromHome: true, desc: "Custom escort arrangements for special needs." },
  { id: "container",      name: "Trailers and Containers",  type: "quote", icon: Container,   desc: "Large and small containers, heavy freight." },
  { id: "relocation",     name: "Home and Office Move",     type: "quote", icon: Home,        desc: "Residential and commercial relocation." },
  { id: "haulage",        name: "Haulage",                  type: "quote", icon: Boxes,       desc: "Multi-value haulage for businesses." },
];

export function getService(serviceId) {
  return services.find((s) => s.id === serviceId);
}

export function getVehicle(serviceId, vehicleId) {
  const s = getService(serviceId);
  return s && s.vehicles ? s.vehicles.find((v) => v.id === vehicleId) : undefined;
}

// Lowest vehicle price in a category, for the "From" label on the home page.
export function startingPrice(service) {
  if (!service.vehicles || service.vehicles.length === 0) return null;
  return Math.min(...service.vehicles.map((v) => v.basePrice));
}