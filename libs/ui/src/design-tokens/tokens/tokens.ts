import { colors } from '../primitives/colors/index.js';
import { spacing } from '../primitives/spacing/index.js';
import { typography } from '../primitives/typography/index.js';
import { radius } from '../primitives/radius/index.js';
import { shadow } from '../primitives/shadow/index.js';
import { motion } from '../primitives/motion/index.js';
import { opacity } from '../primitives/opacity/index.js';
import { breakpoints } from '../primitives/breakpoints/index.js';
import { zIndex } from '../primitives/z-index/index.js';

/**
 * The complete set of **primitive** design tokens — the single source of truth
 * for raw design values. Nothing else in the system should hardcode a color,
 * size, radius, etc. Semantic tokens (`@org/ui/theme`) map onto these.
 */
export const tokens = {
  colors,
  spacing,
  typography,
  radius,
  shadow,
  motion,
  opacity,
  breakpoints,
  zIndex,
} as const;

export type Tokens = typeof tokens;
