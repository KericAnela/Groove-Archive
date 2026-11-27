/*
src/app/
├── _layout.tsx                  (Root Stack)
│   ├── (tabs)                   (Tabs)
│   │   ├── _layout.tsx
│   │   ├── (albums)/            (Tab 1: Archive Stack)
│   │   │   ├── _layout.tsx
│   │   │   ├── index.tsx        (Music archive list screen)
│   │   │   └── [id].tsx         (Album details screen)
│   │   └── stats/               (Tab 2: Stats Stack)
│   │       ├── _layout.tsx
│   │       └── index.tsx        (Archive statistics screen)
│   ├── about.tsx                (Root Stack screen)
│   └── +not-found.tsx           (Root Stack fallback for unmatched routes)
*/

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useHeaderOptions } from '@/hooks/use-header-options';

export default function RootLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <>
      <StatusBar style="auto" />
      <Stack screenOptions={headerOptions}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
        <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
      </Stack>
    </>
  );
}