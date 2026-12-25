import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Link, Stack, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import MusicDetails from '@/components/MusicDetails';
import { FontSize, Spacing } from '@/constants/theme';
import { useMusic } from '@/store/MusicStore';
import { useTheme } from '@/hooks/use-theme';

export default function MusicDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();
  const { item, status } = useMusic(id);

  if (status !== 'ready') {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Loading...' }} />
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  if (!item) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Not Found' }} />
        <EmptyState
          title="Music item not found"
          message={`No archive entry matched "${id}".`}
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen
        options={{
          title: item.title,
          headerRight: () => (
            <Link
              href={{ pathname: '/edit-music/[id]', params: { id: String(item.id) } }}
              style={[styles.editLink, { color: theme.primary }]}
            >
              Edit
            </Link>
          ),
        }}
      />
      <MusicDetails music={item} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Spacing.xl,
  },
  editLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});