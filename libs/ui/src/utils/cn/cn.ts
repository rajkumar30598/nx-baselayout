import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind class names safely.
 *
 * Combines `clsx` (conditional class composition) with `tailwind-merge`
 * (deduplicates conflicting Tailwind utilities, last one wins).
 *
 * @example
 * cn('px-2 py-1', condition && 'px-4') // -> 'py-1 px-4'
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
