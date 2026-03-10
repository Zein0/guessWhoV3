import { useCallback } from 'react';
import messaging from '@react-native-firebase/messaging';
import { useUserStore } from '../store/userStore';
import { gameApi } from '../services/gameApi';
import { useGameStore } from '../store/gameStore';

export function useNotifications() {
  const { setPushToken } = useUserStore();
  const { playerId } = useGameStore();

  const setup = useCallback(async () => {
    try {
      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (!enabled) return;

      const token = await messaging().getToken();
      setPushToken(token);

      if (playerId) {
        await gameApi.registerNotificationToken(token, playerId);
      }

      await messaging().subscribeToTopic('all_players');
    } catch {
      // Non-critical — silent fail
    }
  }, [playerId, setPushToken]);

  const onForegroundMessage = useCallback(() => {
    return messaging().onMessage(async () => {
      // Handle foreground messages — typically ignored since app is open
    });
  }, []);

  return { setup, onForegroundMessage };
}
