'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname } from 'next/navigation';

const SidebarContext = createContext<
  | { open: boolean; setOpen: (open: boolean) => void; toggle: () => void }
  | undefined
>(undefined);

/**
 * Holds the mobile sidenav drawer's open/closed state so the header's hamburger
 * button and the sidebar drawer can share it. Layout/composition state stays in
 * the app (per the architecture). Auto-closes the drawer on navigation.
 */
export function SidebarProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the drawer whenever the route changes (mobile nav tap).
  useEffect(() => setOpen(false), [pathname]);

  const toggle = useCallback(() => setOpen((prev) => !prev), []);

  const value = useMemo(() => ({ open, setOpen, toggle }), [open, toggle]);

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function useSidebar() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error('useSidebar must be used within <SidebarProvider>');
  return ctx;
}
