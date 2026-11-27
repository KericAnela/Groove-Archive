import { Stack, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import EmptyState from '@/components/EmptyState';
import MusicDetails from '@/components/MusicDetails';
import { getAlbumById } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

export default function MusicDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const theme = useTheme();

  const item = getAlbumById(id);

  if (!item) {
    return (
      <View style={[styles.container, { backgroundColor: theme.background }]}>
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
      <Stack.Screen options={{ title: item.title }} />
      <MusicDetails music={item} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});