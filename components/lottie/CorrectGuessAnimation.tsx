import React from 'react';
import LottieView from 'lottie-react-native';

interface CorrectGuessAnimationProps {
  size?: number;
  onComplete?: () => void;
}

export function CorrectGuessAnimation({ size = 150, onComplete }: CorrectGuessAnimationProps) {
  return (
    <LottieView
      source={require('../../assets/lottie/correct.json')}
      autoPlay
      loop={false}
      onAnimationFinish={onComplete}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
