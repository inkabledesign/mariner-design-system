import React, { useState } from 'react';
import { Platform, Pressable, ScrollView } from 'react-native';
import Column from '../../atoms/Column';
import Row from '../../atoms/Row';
import TextStyled from '../../atoms/TextStyled';
import ViewStyled from '../../atoms/ViewStyled';
import OnboardingWrapper from '../../atoms/OnboardingWrapper';
import Button from '../../molecules/Button';
import FormItem from '../../molecules/Input/FormItem';
import InputText from '../../molecules/Input/InputText';
import type { SignInScreenProps } from './index.types';

/**
 * SignInScreen template component
 * Full-screen sign-in form with email/password inputs, social login, and sign-up options
 *
 * @component
 * @example
 * ```tsx
 * <SignInScreen
 *   onSignIn={(email, password) => handleSignIn(email, password)}
 *   onForgotPassword={() => navigate('/forgot-password')}
 *   onAppleLogin={() => handleAppleLogin()}
 *   onGoogleLogin={() => handleGoogleLogin()}
 *   onSignUp={() => navigate('/sign-up')}
 *   onBack={() => navigate(-1)}
 *   themeMode={themeMode}
 *   textureLeftSource={brandTextureLeft}
 *   textureRightSource={brandTextureRight}
 * />
 * ```
 */
const SignInScreen: React.FC<SignInScreenProps> = ({
  onSignIn,
  onForgotPassword,
  onAppleLogin,
  onGoogleLogin,
  onSignUp,
  onBack,
  isLoading = false,
  errorMessage,
  title = 'Mariner Account',
  subtitle = 'Sign in with your existing account.',
  themeMode = 'light',
  breakpoint = 'mobile',
  textureLeftSource,
  textureRightSource,
  onTermsPress,
  onPrivacyPress,
  termsLabel = 'Terms and Conditions',
  privacyLabel = 'Privacy policy',
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSignIn = () => {
    // Reset errors
    setEmailError('');
    setPasswordError('');

    // Basic validation
    let hasError = false;
    if (!email) {
      setEmailError('Email is required');
      hasError = true;
    } else if (!email.includes('@')) {
      setEmailError('Invalid email address');
      hasError = true;
    }

    if (!password) {
      setPasswordError('Password is required');
      hasError = true;
    }

    if (!hasError && onSignIn) {
      onSignIn(email, password);
    }
  };

  return (
    <OnboardingWrapper textureRightSource={textureRightSource} textureLeftSource={textureLeftSource}>
      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          flexGrow: 1,
          width: '100%',
          maxWidth: 560,
          alignSelf: 'center',
          paddingTop: 120,
          paddingBottom: 24,
        }}>
        <Column className="flex-1 justify-between px-md py-lg">
          {onBack ? <Button text="Go back" variant="text" onPress={onBack} /> : null}
          {/* Main Content */}
          <Column className="gap-xl w-full">
            {/* Form Card */}
            <ViewStyled className="bg-material-surface-0 rounded-xl p-lg gap-lg">
              <Column className="gap-xs">
                <TextStyled textStyle="heading4" className="text-brand-primary-100">
                  {title}
                </TextStyled>
                <TextStyled textStyle="body" className="text-material-surface-60">
                  {subtitle}
                </TextStyled>
              </Column>

              <Column className="gap-md">
                {/* Email Input */}
                <FormItem label="Email" error={emailError}>
                  <InputText
                    accessibilityLabel="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    themeMode={themeMode}
                    breakpoint={breakpoint}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                  />
                </FormItem>

                {/* Password Input */}
                <FormItem label="Password" error={passwordError}>
                  <InputText
                    accessibilityLabel="Password"
                    placeholder="Enter your password"
                    value={password}
                    onChangeText={setPassword}
                    themeMode={themeMode}
                    breakpoint={breakpoint}
                    secureTextEntry
                  />
                </FormItem>

                {errorMessage ? (
                  <TextStyled className="text-center text-[13px] text-system-error-100">
                    {errorMessage}
                  </TextStyled>
                ) : null}

                {/* Forgot Password Link */}
                {onForgotPassword ? (
                  <Row className="justify-end px-xs py-xs">
                    <Pressable onPress={onForgotPassword}>
                      <TextStyled className="text-[13px] text-brand-primary-100 underline">
                        Forgot password?
                      </TextStyled>
                    </Pressable>
                  </Row>
                ) : null}
              </Column>

              {/* Sign In Button */}
              <Button
                text="Get on board"
                variant="primary"
                onPress={handleSignIn}
                disabled={isLoading}
              />
            </ViewStyled>

            {/* Social Login & Sign Up */}
            <Column className="gap-xl">
              {/* Login with Apple */}
              {Platform.OS === 'ios' && onAppleLogin ? (
                <Button
                  text="Login with Apple"
                  variant="secondary"
                  onPress={onAppleLogin}
                  disabled={isLoading}
                />
              ) : null}
              {/* Login with Google */}
              {Platform.OS !== 'web' && onGoogleLogin ? (
                <Button
                  text="Login with Google"
                  variant="secondary"
                  onPress={onGoogleLogin}
                  disabled={isLoading}
                />
              ) : null}

              {/* Sign Up Button */}
              {onSignUp ? (
                <Button text="Sign Up" variant="primary" onPress={onSignUp} />
              ) : null}
            </Column>
          </Column>

          {/* Terms and Conditions */}
          <ViewStyled className="px-xs py-md">
            <TextStyled
              textStyle="label"
              className="text-solid-white text-center text-[11.11px] leading-[16px]">
              By signing up or logging in, you acknowledge that you have read and agree to our{' '}
              <TextStyled
                className="underline"
                accessibilityRole={onTermsPress ? 'link' : undefined}
                onPress={onTermsPress}>
                {termsLabel}
              </TextStyled>{' '}
              and{' '}
              <TextStyled
                className="underline"
                accessibilityRole={onPrivacyPress ? 'link' : undefined}
                onPress={onPrivacyPress}>
                {privacyLabel}
              </TextStyled>
            </TextStyled>
          </ViewStyled>
        </Column>
      </ScrollView>
    </OnboardingWrapper>
  );
};

export default SignInScreen;
