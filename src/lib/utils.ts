import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getDefaultAvatar(gender: string | null | undefined, name: string = "User"): string {
  // Normalize gender to handle different formats if necessary (e.g., "Laki-laki", "Pria", "L", "1")
  // Assuming 'L' or '1' is Male, 'P' or '2' is Female based on typical Indonesian systems
  const g = String(gender).toUpperCase();

  if (g === "L" || g === "LAKI-LAKI" || g === "PRIA" || g === "1") {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4`;
  }

  if (g === "P" || g === "PEREMPUAN" || g === "WANITA" || g === "2") {
    return `https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka&backgroundColor=ffdfbf`;
  }

  // Fallback to name-based seed if gender is unknown
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`;
}

export function getInitials(name: string = ""): string {
  if (!name) return "";
  const words = name.trim().split(/\s+/);
  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}
