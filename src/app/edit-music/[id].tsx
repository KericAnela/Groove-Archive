import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { MusicForm, musicToFormValues } from '@/components/MusicForm';
import { FontSize, Spacing } from '@/constants/theme';
import { getAlbumById, updateMusic, type NewMusicInput } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

export default function EditMusicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const item = getAlbumById(id);

  if (!item) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Edit Music', presentation: 'modal' }} />
        <Text style={[styles.notFoundTitle, { color: theme.text }]}>
          Item not found
        </Text>
        <Text style={[styles.notFoundBody, { color: theme.muted }]}>
          No music release matches ID "{id ?? ''}".
        </Text>
      </View>
    );
  }

  async function handleUpdateSubmit(payload: NewMusicInput) {
    if (!item) return;
    await updateMusic(item.id, payload);
    router.back();
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Edit Music', presentation: 'modal' }} />
      <MusicForm
        key={String(item.id)}
        initialValues={musicToFormValues(item)}
        submitLabel="Save Changes"
        onSubmit={handleUpdateSubmit}
        onCancel={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.xl,
    gap: Spacing.xs,
  },
  notFoundTitle: {
    fontSize: FontSize.title,
    fontWeight: '700',
  },
  notFoundBody: {
    fontSize: FontSize.body,
    textAlign: 'center',
  },
});