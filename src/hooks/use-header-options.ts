import { useTheme } from '@/hooks/use-theme';

export function useHeaderOptions() {
  const theme = useTheme();

  return {
    headerStyle: { backgroundColor: theme.background },
    headerTintColor: theme.text,
    headerShadowVisible: false,
  } as const;
}