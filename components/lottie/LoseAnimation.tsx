import React from 'react';
import { StyleSheet, View } from 'react-native';
import LottieView from 'lottie-react-native';

interface LoseAnimationProps {
  onComplete?: () => void;
}

export function LoseAnimation({ onComplete }: LoseAnimationProps) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <LottieView
        source={require('../../assets/lottie/lose.json')}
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
