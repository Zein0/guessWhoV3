import { withSpring, withTiming } from 'react-native-reanimated';

export const springConfig = {
  damping: 18,
  stiffness: 200,
  mass: 0.8,
};

export const fastTiming = { duration: 150 };
export const modalTiming = { duration: 220 };

export const pressAnimation = (pressed: boolean) =>
  withSpring(pressed ? 0.96 : 1, springConfig);

export const fadeIn = () => withTiming(1, { duration: 200 });
export const fadeOut = () => withTiming(0, { duration: 150 });

export const slideInFromTop = () => withSpring(0, springConfig);
export const slideOutToTop = (offset: number) => withTiming(-offset, { duration: 200 });
