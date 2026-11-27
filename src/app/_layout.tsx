import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export default function RootLayout() {
  const theme = useTheme();

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: theme.background },
          headerTintColor: theme.text,
          contentStyle: { backgroundColor: theme.background },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'My Collection',
            headerRight: () => (
              <Link href="/about" asChild>
                <Pressable style={{ paddingHorizontal: 8 }}>
                  <Text style={{ color: theme.text, fontSize: 16 }}>About</Text>
                </Pressable>
              </Link>
            ),
          }}
        />
        <Stack.Screen name="about" options={{ title: 'About' }} />
      </Stack>
    </>
  );
}