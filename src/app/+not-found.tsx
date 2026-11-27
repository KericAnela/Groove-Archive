import { Link, Stack } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function NotFoundScreen() {
  const theme = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Not Found' }} />

      <Text style={[styles.title, { color: theme.text }]}>Page not found</Text>
      <Text style={[styles.message, { color: theme.muted }]}>
        The page does not exist in this archive.
      </Text>

      <Link
        href="/"
        replace
        style={[
          styles.link,
          { backgroundColor: theme.primary, color: theme.onPrimary },
        ]}
      >
        Go back
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  message: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
  link: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    fontSize: FontSize.body,
    fontWeight: 'bold',
    overflow: 'hidden',
  },
});