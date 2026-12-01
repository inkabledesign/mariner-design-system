import type { ImageSource } from 'expo-image';
import type { Breakpoint } from '@inkabledesign/mariner-theme';

export interface SignUpScreenProps {
  /** Callback when user submits the sign-up form */
  onSignUp?: (name: string, email: string, password: string) => void | Promise<void>;
  /** Callback when user taps "Sign up with Apple" — button renders on iOS only */
  onAppleSignUp?: () => void;
  /** Callback when user taps "Sign up with Google" — button renders on native only */
  onGoogleSignUp?: () => void;
  /** Callback when user taps the "Go back" text button — rendered only when provided */
  onBack?: () => void;
  /** Loading state for sign-up button */
  isLoading?: boolean;
  /** Error message to display */
  errorMessage?: string;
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
  /** Footer legal links — rendered as links only when the callback is provided */
  onTermsPress?: () => void;
  onPrivacyPress?: () => void;
  /** Footer legal labels — default to Mariner Account copy */
  termsLabel?: string;
  privacyLabel?: string;
}
