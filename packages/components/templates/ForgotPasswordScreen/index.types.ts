import type { ImageSource } from 'expo-image';
import type { Breakpoint } from '@inkabledesign/mariner-theme';

export interface ForgotPasswordScreenProps {
  /** Callback when user submits the reset form */
  onResetPassword?: (email: string) => void | Promise<void>;
  /** Callback when user taps the "Go back" text button — rendered only when provided */
  onBack?: () => void;
  /** Callback when user taps the sign-in link */
  onSignIn?: () => void;
  /** Loading state for the submit button */
  isLoading?: boolean;
  /** Error message to display */
  errorMessage?: string;
  /** Shown after a successful request instead of the form actions */
  successMessage?: string;
  /** Screen heading — defaults to Mariner Account copy */
  title?: string;
  /** Supporting line under the heading */
  subtitle?: string;
  /** Theme mode forwarded to inputs @default 'light' */
  themeMode?: 'light' | 'dark';
  /** Responsive breakpoint forwarded to inputs @default 'mobile' */
  breakpoint?: Breakpoint;
  /** Brand texture sources forwarded to OnboardingWrapper */
  textureLeftSource?: ImageSource | string;
  textureRightSource?: ImageSource | string;
}
