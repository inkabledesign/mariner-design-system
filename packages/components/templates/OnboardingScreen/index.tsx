import React from 'react';
import { useWindowDimensions } from 'react-native';
import { Image as ExpoImage } from 'expo-image';
import { SafeAreaView } from 'react-native-safe-area-context';
import Column from '../../atoms/Column';
import Icon from '../../atoms/Icon';
import TextStyled from '../../atoms/TextStyled';
import ViewStyled from '../../atoms/ViewStyled';
import OnboardingWrapper from '../../atoms/OnboardingWrapper';
import Button from '../../molecules/Button';
import type { OnboardingScreenProps } from './index.types';

/**
 * OnboardingScreen template component
 * Full-screen onboarding with a brand mark (logo or icon), title, and CTA
 * button. Optional eyebrow, description, secondary actions and footnote cover
 * welcome-style variants.
 *
 * @component
 * @example
 * ```tsx
 * <OnboardingScreen
 *   mark={{ type: 'logo', source: require('@/assets/images/brand/app-logo.png') }}
 *   title={'Tidal intelligence\nfor every passage'}
 *   onStartJourney={() => navigate('/sign-in')}
 *   textureLeftSource={brandTextureLeft}
 *   textureRightSource={brandTextureRight}
 * />
 * ```
 */
const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  title = 'Your sailing theory \nlearning companion',
  titleTextStyle = 'heading4',
  titleFontWeight,
  description,
  logo,
  actions,
  footnote,
  textureLeftSource,
  textureRightSource,
  children,
}) => {
  const { width } = useWindowDimensions();

  return (
    <OnboardingWrapper textureRightSource={textureRightSource} textureLeftSource={textureLeftSource}>
      <SafeAreaView style={{ flex: 1 }}>
        <Column className="flex-1 items-center justify-between px-xl py-lg">
          {/* Header Section */}
          <Column className="items-center gap-lg pt-sm">
            {/* Brand mark */}
            {logo?.source && (
              <ExpoImage
                source={typeof logo.source === 'string' ? { uri: logo.source } : logo.source}
                style={{
                  width: width * 0.25,
                  aspectRatio: 1,
                }}
                transition={100}
                contentFit="contain"
                contentPosition="center"
                placeholder="blur"
              />
            )}

            {/* Title */}
            <ViewStyled className="w-full items-center">
              <TextStyled
                textStyle={titleTextStyle}
                fontWeight={titleFontWeight}
                className="text-solid-white text-center">
                {title}
              </TextStyled>
            </ViewStyled>

            {/* Description */}
            {description ? (
              <TextStyled className="text-solid-white text-lg text-center">
                {description}
              </TextStyled>
            ) : null}
          </Column>
          <Column>{children}</Column>
          {/* Bottom Section */}
          <Column className="w-full gap-xl pb-xxl">
            <Column className="w-full gap-sm">
              {actions?.map(action => (
                <Button
                  key={action.label}
                  text={action.label}
                  variant={action.variant ?? 'secondary'}
                  onPress={action.onPress}
                />
              ))}
            </Column>
            {footnote ? (
              <TextStyled className="text-solid-white text-sm text-center">
                {footnote}
              </TextStyled>
            ) : null}
          </Column>
        </Column>
      </SafeAreaView>
    </OnboardingWrapper>
  );
};

export default OnboardingScreen;
