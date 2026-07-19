import type { HTMLAttributes } from 'react';
import type { CardVariantProps } from './Card.styles.js';

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>, CardVariantProps {}

export type CardSectionProps = HTMLAttributes<HTMLDivElement>;
export type CardTitleProps = HTMLAttributes<HTMLHeadingElement>;
export type CardDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
