import { createApiClient } from '@cake-planet/shared/api';
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';
import { Platform } from 'react-native';

const getBaseUrl = (): string => {
  if (__DEV__) {
    // 10.0.2.2 for Android Studio Emulator, localhost for iOS Simulators / LAN IP for physical phones
    return Platform.OS === 'android' ? 'http://10.0.2.2:8000' : 'http://192.168.1.11:8000';
  }
  return 'https://api.cakeplanet.com';
};

export const apiClient = createApiClient({
  baseURL: getBaseUrl(),
  getToken: async () => {
    try {
      return await SecureStore.getItemAsync('cp_token');
    } catch {
      return null;
    }
  },
  onUnauthorized: () => {
    router.replace('/(auth)');
  },
});
