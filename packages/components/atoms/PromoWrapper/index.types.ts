import type { ReactNode } from 'react';
import type { ImageSource } from 'expo-image';

export type PromoWrapperVariant = 'primary' | 'gradient' | 'gradient-light' | 'dark' | 'light';

export interface PromoWrapperProps {
  /**
   * Card content.
   */
  children?: ReactNode;

  /**
   * Headline.
   */
  headline?: string;

  /**
   * Sub-headline.
   */
  subHeadline?: string;

  /**
   * Radius of the card.
   * @default 'xl'
   */
  radius?: 'xxxs' | 'xxs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'xxxl' | 'undefined';

  /**
   * Visual variant — controls text/background colours. The background image
   * comes via `imageSource`.
   * @default 'primary'
   */
  variant?: PromoWrapperVariant;

  /**
   * Background hero image. The component library does not bundle brand PNGs —
   * the consumer supplies them. Ignored when `background` is provided.
   */
  imageSource?: ImageSource | string;

  /**
   * Hero background slot rendered absolute at the top of the card — use it
   * for code-rendered heroes (gradients, brand textures) instead of a raster
   * image. The supplied element controls its own sizing (e.g. full-width,
   * square aspect).
   */
  background?: ReactNode;

  /**
   * Additional Tailwind classes for the container.
   */
  className?: string;
}
