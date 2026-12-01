import React, { useState } from 'react';
import { Platform, ScrollView } from 'react-native';
import Column from '../../atoms/Column';
import TextStyled from '../../atoms/TextStyled';
import ViewStyled from '../../atoms/ViewStyled';
import OnboardingWrapper from '../../atoms/OnboardingWrapper';
import Button from '../../molecules/Button';
import FormItem from '../../molecules/Input/FormItem';
import InputText from '../../molecules/Input/InputText';
import type { SignUpScreenProps } from './index.types';

/**
 * SignUpScreen template component
 * Full-screen sign-up form with name, email, and password inputs
 *
 * @component
 * @example
 * ```tsx
 * <SignUpScreen
 *   onSignUp={(name, email, password) => handleSignUp(name, email, password)}
 *   onAppleSignUp={() => handleAppleSignUp()}
 *   onBack={() => navigate(-1)}
 *   themeMode={themeMode}
 *   textureLeftSource={brandTextureLeft}
 *   textureRightSource={brandTextureRight}
 * />
 * ```
 */
const SignUpScreen: React.FC<SignUpScreenProps> = ({
  onSignUp,
  onAppleSignUp,
  onGoogleSignUp,
  onBack,
  isLoading = false,
  errorMessage,
  title = 'Create your Mariner Account',
  subtitle = 'One account for Mariner products.',
  themeMode = 'light',
  breakpoint = 'mobile',
  textureLeftSource,
  textureRightSource,
  onTermsPress,
  onPrivacyPress,
  termsLabel = 'Terms and Conditions',
  privacyLabel = 'Privacy policy',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nameError, setNameError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleSignUp = () => {
    // Reset errors
    setNameError('');
    setEmailError('');
    setPasswordError('');

    // Basic validation
    let hasError = false;
    if (!name) {
      setNameError('Name is required');
      hasError = true;
    }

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
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters');
      hasError = true;
    }

    if (!hasError && onSignUp) {
      onSignUp(name, email, password);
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
                {/* Name Input */}
                <FormItem label="Name" error={nameError}>
                  <InputText
                    accessibilityLabel="Name"
                    placeholder="Enter your name"
                    value={name}
                    onChangeText={setName}
                    themeMode={themeMode}
                    breakpoint={breakpoint}
                    autoCapitalize="words"
                    autoCorrect={false}
                  />
                </FormItem>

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
              </Column>

              {errorMessage ? (
                <TextStyled className="text-center text-[13px] text-system-error-100">
                  {errorMessage}
                </TextStyled>
              ) : null}

              {/* Sign Up Button */}
              <ViewStyled className="pt-md">
                <Button
                  text="Get on board"
                  variant="primary"
                  onPress={handleSignUp}
                  disabled={isLoading}
                />
              </ViewStyled>
            </ViewStyled>

            <Column className="gap-xl pb-xxl">
              {Platform.OS === 'ios' && onAppleSignUp ? (
                <Button
                  text="Sign up with Apple"
                  variant="secondary"
                  onPress={onAppleSignUp}
                  disabled={isLoading}
                />
              ) : null}
              {Platform.OS !== 'web' && onGoogleSignUp ? (
                <Button
                  text="Sign up with Google"
                  variant="secondary"
                  onPress={onGoogleSignUp}
                  disabled={isLoading}
                />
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

export default SignUpScreen;
