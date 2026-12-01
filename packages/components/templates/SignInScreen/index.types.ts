import type { ImageSource } from 'expo-image';
import type { Breakpoint } from '@inkabledesign/mariner-theme';

export interface SignInScreenProps {
  /** Callback when user submits the sign-in form */
  onSignIn?: (email: string, password: string) => void | Promise<void>;
  /** Callback when user taps "Forgot password?" */
  onForgotPassword?: () => void;
  /** Callback when user taps "Login with Apple" — button renders on iOS only */
  onAppleLogin?: () => void;
  /** Callback when user taps "Login with Google" — button renders on native only */
  onGoogleLogin?: () => void;
  /** Callback when user taps "Sign Up" */
  onSignUp?: () => void;
  /** Callback when user taps the "Go back" text button — rendered only when provided */
  onBack?: () => void;
  /** Loading state for sign-in button */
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
