import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { MusicForm, musicToFormValues } from '@/components/MusicForm';
import { FontSize, Spacing } from '@/constants/theme';
import type { NewMusicInput } from '@/data/api';
import { useMusic, useMusicStore } from '@/store/MusicStore';
import { useTheme } from '@/hooks/use-theme';

export default function EditMusicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const theme = useTheme();

  const { item, status } = useMusic(id);
  const updateMusic = useMusicStore((state) => state.updateMusic);

  if (status !== 'ready') {
    return (
      <View style={[styles.centered, { backgroundColor: theme.background }]}>
        <Stack.Screen options={{ title: 'Edit Music', presentation: 'modal' }} />
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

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

  const currentItem = item;

  async function handleUpdateSubmit(payload: NewMusicInput) {
    await updateMusic(currentItem.id, payload);
    router.back();
  }

  return (
    <View style={[styles.screen, { backgroundColor: theme.background }]}>
      <Stack.Screen options={{ title: 'Edit Music', presentation: 'modal' }} />
      <MusicForm
        key={String(currentItem.id)}
        initialValues={musicToFormValues(currentItem)}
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