import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link, Stack, useFocusEffect, useLocalSearchParams } from 'expo-router';
import EmptyState from '@/components/EmptyState';
import MusicDetails from '@/components/MusicDetails';
import { FontSize, Spacing } from '@/constants/theme';
import { getAlbumById } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Music } from '@/types';

export default function MusicDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();

  const [item, setItem] = useState<Music | undefined>(() => getAlbumById(id));

  useFocusEffect(
    useCallback(() => {
      setItem(getAlbumById(id));
    }, [id])
  );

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
    padding: Spacing.xl,
  },
  editLink: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});