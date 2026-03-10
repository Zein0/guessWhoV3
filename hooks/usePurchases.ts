import { useCallback } from 'react';
import { Platform } from 'react-native';
import Purchases, { PurchasesPackage } from 'react-native-purchases';
import { useRouter } from 'expo-router';
import { useUserStore } from '../store/userStore';

const REVENUE_CAT_IOS_KEY = process.env.REVENUE_CAT_IOS_KEY ?? '';
const REVENUE_CAT_ANDROID_KEY = process.env.REVENUE_CAT_ANDROID_KEY ?? '';

export function usePurchases() {
  const { isPremium, setPremium } = useUserStore();
  const router = useRouter();

  const initialize = useCallback(() => {
    const apiKey = Platform.OS === 'ios' ? REVENUE_CAT_IOS_KEY : REVENUE_CAT_ANDROID_KEY;
    if (apiKey) {
      Purchases.configure({ apiKey });
    }
  }, []);

  const checkAndRestoreOnLaunch = useCallback(async () => {
    try {
      const info = await Purchases.restoreTransactions();
      const premium = info.activeSubscriptions.length > 0;
      setPremium(premium);
    } catch {
      // Silent fail on launch
    }
  }, [setPremium]);

  const restorePurchases = useCallback(async (): Promise<boolean> => {
    try {
      const info = await Purchases.restoreTransactions();
      const premium = info.activeSubscriptions.length > 0;
      setPremium(premium);
      return premium;
    } catch {
      return false;
    }
  }, [setPremium]);

  const purchasePackage = useCallback(
    async (pkg: PurchasesPackage): Promise<boolean> => {
      try {
        const { customerInfo } = await Purchases.purchasePackage(pkg);
        const premium = customerInfo.activeSubscriptions.length > 0;
        setPremium(premium);
        return premium;
      } catch {
        return false;
      }
    },
    [setPremium],
  );

  const getOfferings = useCallback(async () => {
    try {
      return await Purchases.getOfferings();
    } catch {
      return null;
    }
  }, []);

  const openPaywall = useCallback(() => {
    router.push('/(premium)/paywall');
  }, [router]);

  return {
    isPremium,
    initialize,
    checkAndRestoreOnLaunch,
    restorePurchases,
    purchasePackage,
    getOfferings,
    openPaywall,
  };
}
