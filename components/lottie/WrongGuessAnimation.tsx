import React from 'react';
import LottieView from 'lottie-react-native';

interface WrongGuessAnimationProps {
  size?: number;
  onComplete?: () => void;
}

export function WrongGuessAnimation({ size = 150, onComplete }: WrongGuessAnimationProps) {
  return (
    <LottieView
      source={require('../../assets/lottie/wrong.json')}
      autoPlay
      loop={false}
      onAnimationFinish={onComplete}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}
