import React from 'react';
import LottieView from 'lottie-react-native';

interface LoadingAnimationProps {
  size?: number;
}

export function LoadingAnimation({ size = 80 }: LoadingAnimationProps) {
  return (
    <LottieView
      source={require('../../assets/lottie/loading.json')}
      autoPlay
      loop
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
