import soldStock from '../data/sold-stock.json';

export interface SoldVehicle {
  slug: string;
  title: string;
  year: number | null;
  make: string;
  model: string;
  category: string;
  image: string;
  sortOrder: number;
}

const vehicles = (soldStock as SoldVehicle[]).slice().sort((a, b) => a.sortOrder - b.sortOrder);

const titleCounts = vehicles.reduce<Record<string, number>>((acc, car) => {
  acc[car.title] = (acc[car.title] || 0) + 1;
  return acc;
}, {});

function titleCase(value: string) {
  return value
    .split('-')
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function slugFromTitle(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function soldDisplayTitle(car: SoldVehicle): string {
  const yearPrefix = car.year && !car.title.startsWith(String(car.year)) ? `${car.year} ` : '';
  const base = `${yearPrefix}${car.title}`;
  if ((titleCounts[car.title] || 0) < 2) return base;
  const expected = slugFromTitle(car.title);
  if (car.slug === expected) return base;
  const extra = car.slug.startsWith(`${expected}-`) ? car.slug.slice(expected.length + 1) : '';
  return extra ? `${base} · ${titleCase(extra)}` : base;
}

export function getSoldStock(): SoldVehicle[] {
  return vehicles;
}

export function getFeaturedSold(limit = 6): SoldVehicle[] {
  return vehicles.slice(0, limit);
}

export function soldMakes(list = vehicles): string[] {
  return [...new Set(list.map(car => car.make))];
}

export function soldCategories(list = vehicles): string[] {
  return [...new Set(list.map(car => car.category))];
}

export const SOLD_COUNT = vehicles.length;
export const SOLD_MAKE_COUNT = soldMakes().length;
