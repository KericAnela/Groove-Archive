import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { musicList } from '@/data/music_list';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function StatsScreen() {
  const theme = useTheme();
  const totalItems = musicList.length;

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={[styles.card, { backgroundColor: theme.background }]}>
        <Text style={[styles.label, { color: theme.muted }]}>Total Albums</Text>
        <Text style={[styles.value, { color: theme.text }]}>{totalItems}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.body,
  },
  value: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
});