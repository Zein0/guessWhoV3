import React from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';

interface WinAnimationProps {
  onComplete?: () => void;
}

export function WinAnimation({ onComplete }: WinAnimationProps) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LottieView
        source={require('../../assets/lottie/win.json')}
        autoPlay
        loop={false}
        onAnimationFinish={onComplete}
        style={styles.lottie}
        resizeMode="cover"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  lottie: {
    flex: 1,
  },
});
