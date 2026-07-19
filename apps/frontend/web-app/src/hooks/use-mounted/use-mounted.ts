'use client';

import { useEffect, useState } from 'react';

/**
 * App-wide hook shared across features. Returns `true` after the first client
 * render — handy for gating browser-only UI and avoiding hydration mismatches.
 * App-wide? Keep it here in `src/hooks/`. Feature-only? Keep it in the
 * feature's own `hooks/` folder instead.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
