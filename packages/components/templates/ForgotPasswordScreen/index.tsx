import React, { useState } from 'react';
import { Pressable, ScrollView } from 'react-native';
import Column from '../../atoms/Column';
import Row from '../../atoms/Row';
import TextStyled from '../../atoms/TextStyled';
import ViewStyled from '../../atoms/ViewStyled';
import OnboardingWrapper from '../../atoms/OnboardingWrapper';
import Button from '../../molecules/Button';
import FormItem from '../../molecules/Input/FormItem';
import InputText from '../../molecules/Input/InputText';
import type { ForgotPasswordScreenProps } from './index.types';

/**
 * ForgotPasswordScreen template component
 * Same layout family as SignInScreen/SignUpScreen: requests a password reset
 * email for a Mariner Account.
 */
const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onResetPassword,
  onBack,
  onSignIn,
  isLoading = false,
  errorMessage,
  successMessage,
  title = 'Reset your password',
  subtitle = 'Enter the email for your Mariner Account and we will send you a reset link.',
  themeMode = 'light',
  breakpoint = 'mobile',
  textureLeftSource,
  textureRightSource,
}) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');

  const handleReset = () => {
    setEmailError('');

    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!email.includes('@')) {
      setEmailError('Invalid email address');
      return;
    }

    onResetPassword?.(email);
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
                    disabled={!!successMessage}
                  />
                </FormItem>

                {errorMessage ? (
                  <TextStyled className="text-center text-[13px] text-system-error-100">
                    {errorMessage}
                  </TextStyled>
                ) : null}

                {successMessage ? (
                  <TextStyled className="text-center text-[13px] text-system-success-100">
                    {successMessage}
                  </TextStyled>
                ) : null}
              </Column>

              {successMessage ? (
                <Button text="Back to sign in" variant="primary" onPress={onSignIn ?? onBack} />
              ) : (
                <Button
                  text="Send reset link"
                  variant="primary"
                  onPress={handleReset}
                  disabled={isLoading}
                />
              )}
            </ViewStyled>

            {/* Sign In Link */}
            {onSignIn || onBack ? (
              <Row className="justify-center">
                <Pressable onPress={onSignIn ?? onBack}>
                  <TextStyled className="text-[13px] text-solid-white underline">
                    Back to sign in
                  </TextStyled>
                </Pressable>
              </Row>
            ) : null}
          </Column>
        </Column>
      </ScrollView>
    </OnboardingWrapper>
  );
};

export default ForgotPasswordScreen;
