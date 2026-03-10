import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import * as SplashScreen from 'expo-splash-screen';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Stack } from 'expo-router';
import { AlertModalProvider } from '../components/modals/AlertModal';
import { usePurchases } from '../hooks/usePurchases';
import { useNotifications } from '../hooks/useNotifications';

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 1000 * 60 * 5,
    },
  },
});

function AppProviders({ children }: { children: React.ReactNode }) {
  const { initialize, checkAndRestoreOnLaunch } = usePurchases();
  const { setup: setupNotifications } = useNotifications();

  useEffect(() => {
    initialize();
    checkAndRestoreOnLaunch();
    setupNotifications();
  }, [initialize, checkAndRestoreOnLaunch, setupNotifications]);

  return <>{children}</>;
}

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <AlertModalProvider>
        <AppProviders>
          <StatusBar style="light" />
          <Stack
            screenOptions={{
              headerShown: false,
              contentStyle: { backgroundColor: '#0A0A0F' },
              animation: 'slide_from_right',
            }}
          >
            <Stack.Screen name="index" />
            <Stack.Screen name="(game)/board-select" />
            <Stack.Screen name="(game)/lobby" />
            <Stack.Screen name="(game)/game" />
            <Stack.Screen name="(game)/result" />
            <Stack.Screen name="(offline)/setup" />
            <Stack.Screen name="(offline)/ready-screen" />
            <Stack.Screen name="(premium)/paywall" />
            <Stack.Screen name="(legal)/privacy-policy" />
            <Stack.Screen name="(legal)/terms-of-service" />
            <Stack.Screen name="(legal)/about" />
          </Stack>
        </AppProviders>
      </AlertModalProvider>
    </QueryClientProvider>
  );
}
