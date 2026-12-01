import MaskedViewImpl from '@react-native-masked-view/masked-view';
import { BlurView, type BlurViewProps } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React, { type ComponentType, type ReactElement, type ReactNode } from 'react';
import {
  Platform,
  StyleSheet,
  type ViewProps,
} from 'react-native';

import { StyledView } from '../../utils/styled';

// The package's bundled class-component types are incompatible with
// React 19.3 / RN 0.88 JSX checking — cast to a function component type.
const MaskedView = MaskedViewImpl as unknown as ComponentType<
  ViewProps & {
    maskElement: ReactElement;
    androidRenderingMode?: 'software' | 'hardware';
  }
>;

const maskColors = [
  'rgba(255, 255, 255, 0)',
  'rgba(255, 255, 255, 0.8)',
  'rgba(255, 255, 255, 1)',
] as const;
const webMask = `linear-gradient(to bottom, ${maskColors.join(', ')})`;

export interface ProgressiveBlurProps {
  /**
   * Content rendered above the blur. When provided, the overlay sizes to the
   * content; otherwise it keeps the original 12.5% viewport-height overlay.
   */
  children?: ReactNode;
  /**
   * Ref to the BlurTargetView wrapping the content beneath this overlay.
   * Required for the blur to render on Android — ignored on iOS.
   */
  blurTarget?: BlurViewProps['blurTarget'];
  /** Blur intensity passed through to expo-blur. */
  intensity?: number;
  /** Blur tint passed through to expo-blur. */
  tint?: BlurViewProps['tint'];
  onLayout?: ViewProps['onLayout'];
  className?: string;
}

export default function ProgressiveBlur({
  children,
  blurTarget,
  intensity = 50,
  tint = 'systemThickMaterialLight',
  onLayout,
  className,
}: ProgressiveBlurProps) {
  const hasChildren = children !== undefined && children !== null;

  const maskElement = (
    <LinearGradient
      colors={maskColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={StyleSheet.absoluteFill}
    />
  );

  return (
    <StyledView
      pointerEvents="box-none"
      onLayout={onLayout}
      style={[styles.container, !hasChildren && styles.empty]}
      className={className}>
      {Platform.OS === 'web' ? (
        <BlurView
          pointerEvents="none"
          intensity={intensity}
          tint={tint}
          style={webBlurStyle}
        />
      ) : (
        <MaskedView
          pointerEvents="none"
          style={StyleSheet.absoluteFill}
          maskElement={maskElement}>
          <BlurView
            style={StyleSheet.absoluteFill}
            intensity={intensity}
            tint={tint}
            blurMethod={blurTarget ? 'dimezisBlurViewSdk31Plus' : 'none'}
            blurTarget={blurTarget}
          />
        </MaskedView>
      )}
      {children}
    </StyledView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    justifyContent: 'flex-end',
  },
  empty: { height: '12.5%' },
});

const webBlurStyle = { ...StyleSheet.absoluteFill, maskImage: webMask, WebkitMaskImage: webMask };
