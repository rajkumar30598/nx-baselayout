/**
 * @org/ui/icons — the single icon source for the design system.
 *
 * Re-exports Lucide so apps and UI components import icons from one place
 * (`@org/ui/icons`) rather than depending on `lucide-react` directly. This lets
 * us swap or extend the icon set later without touching consumers.
 */
export * from 'lucide-react';
export type { LucideIcon, LucideProps } from 'lucide-react';
