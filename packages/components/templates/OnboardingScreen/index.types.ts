import type { ImageSource } from 'expo-image';
import type { TypographyTextScale } from '@inkabledesign/mariner-theme';
import type { IconName } from '../../types/icons.type';
import type { ButtonVariant } from '../../molecules/Button/index.types';

/**
 * Brand mark rendered above the title — a logo image or an icon
 * (mutually exclusive slot).
 */
export type OnboardingScreenMark =
   {
      /** require() result, URL, or source object */
      source: ImageSource | string | number;
      /** Logo width as a fraction of the window width @default 0.25 */
      widthRatio?: number;
    }
 

export interface OnboardingScreenAction {
  label: string;
  onPress: () => void;
  /** @default 'secondary' */
  variant?: ButtonVariant;
}

export interface OnboardingScreenProps {  
  /** Screen heading */
  title?: string;
  /** Title text style @default 'heading4' */
  titleTextStyle?: keyof TypographyTextScale;
  /** Title font weight override (e.g. '600' for a display heading) */
  titleFontWeight?: '300' | '400' | '500' | '600' | '700';
  /** Eyebrow line rendered above the title (e.g. 'MARINER SLIP') */
  eyebrow?: string;
  /** Supporting line rendered under the title */
  description?: string;
  /** Brand mark rendered above the title — rendered only when provided */
  logo?: OnboardingScreenMark;
  /** Additional buttons rendered under the CTA */
  actions?: OnboardingScreenAction[];
  /** Small print rendered under the actions */
  footnote?: string;
  /** Brand texture sources forwarded to OnboardingWrapper */
  textureLeftSource?: ImageSource | string;
  textureRightSource?: ImageSource | string;
  children?: React.ReactNode;
}
