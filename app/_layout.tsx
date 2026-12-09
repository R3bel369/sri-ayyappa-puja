import React, { useEffect } from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useFonts } from 'expo-font';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  NotoSansTelugu_400Regular,
  NotoSansTelugu_500Medium,
  NotoSansTelugu_700Bold,
} from '@expo-google-fonts/noto-sans-telugu';
import { SettingsProvider, useSettings } from '../context/settings';
import { FONT } from '../theme/colors';

SplashScreen.preventAutoHideAsync().catch(() => {});

function Inner() {
  const [fontsLoaded] = useFonts({ NotoSansTelugu_400Regular, NotoSansTelugu_500Medium, NotoSansTelugu_700Bold });
  const { ready, colors, isDark } = useSettings();
  const ok = fontsLoaded && ready;
  useEffect(() => {
    if (ok) SplashScreen.hideAsync().catch(() => {});
  }, [ok]);
  if (!ok) return null;
  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.primary,
          headerTitleStyle: { fontFamily: FONT.bold, color: colors.text },
          contentStyle: { backgroundColor: colors.bg },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="contents" options={{ title: 'విషయ సూచిక' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <SettingsProvider>
        <Inner />
      </SettingsProvider>
    </SafeAreaProvider>
  );
}
