import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugifyCounty(name: string) {
  return name
    .toLowerCase()
    .replace(/ county/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '');
}

export function splitCounties(countyStr: string) {
  if (!countyStr) return [];
  // Splits by " / ", "/", " and ", or ", "
  return countyStr.split(/ \/ |\/| and |, /).map(s => s.trim()).filter(Boolean);
}
