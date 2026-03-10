import React from 'react';
import { StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

interface ReadyAnimationProps {
  size?: number;
}

export function ReadyAnimation({ size = 200 }: ReadyAnimationProps) {
  return (
    <LottieView
      source={require('../../assets/lottie/ready.json')}
      autoPlay
      loop
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}

const styles = StyleSheet.create({});
