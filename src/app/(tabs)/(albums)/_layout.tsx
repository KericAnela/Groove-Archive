import { Link, Stack } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { useHeaderOptions } from '@/hooks/use-header-options';
import { useTheme } from '@/hooks/use-theme';

export const unstable_settings = {
  initialRouteName: 'index',
};

export default function AlbumsStackLayout() {
  const headerOptions = useHeaderOptions();
  const theme = useTheme();

  return (
    <Stack screenOptions={headerOptions}>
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
      <Stack.Screen name="[id]" options={{ title: 'Details' }} />
    </Stack>
  );
}