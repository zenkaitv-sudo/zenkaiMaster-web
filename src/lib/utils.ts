import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// combine conditional class names and resolve conflicting tailwind utilities
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
