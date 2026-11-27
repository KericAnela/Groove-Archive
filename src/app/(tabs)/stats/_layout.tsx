import { Stack } from 'expo-router';
import { useHeaderOptions } from '@/hooks/use-header-options';

export default function StatsStackLayout() {
  const headerOptions = useHeaderOptions();

  return (
    <Stack screenOptions={headerOptions}>
      <Stack.Screen
        name="index"
        options={{ title: 'Stats' }}
      />
    </Stack>
  );
}