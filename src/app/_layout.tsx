import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';
import { useEffect } from 'react';
import { useMusicStore } from '../store/MusicStore';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  const theme = useTheme();
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          ...headerOptions,
          headerStyle: {
            backgroundColor: theme.card,
            ...(typeof headerOptions?.headerStyle === 'object' ? headerOptions.headerStyle : {}),
          },
          headerTintColor: headerOptions?.headerTintColor ?? theme.text,
          contentStyle: {
            backgroundColor: theme.background,
            ...(typeof headerOptions?.headerTintColor === 'object' ? headerOptions.headerTintColor : {}),
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="new-album"
          options={{
            presentation: 'modal',
            title: 'New Album',
          }}
        />
        <Stack.Screen
          name="edit-music/[id]"
          options={{
            presentation: 'modal',
            title: 'Edit Music',
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}