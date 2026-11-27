import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { musicList } from '@/data/music_list';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function StatsScreen() {
  const theme = useTheme();
  const totalItems = musicList.length;
  const featuredItem = musicList[0];

  return (
    <ScrollView
      style={[styles.screen, { backgroundColor: theme.background }]}
      contentContainerStyle={styles.content}
    >
      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.label, { color: theme.muted }]}>Total Albums</Text>
        <Text style={[styles.value, { color: theme.text }]}>{totalItems}</Text>
      </View>

      {featuredItem && (
        <View
          style={[
            styles.card,
            { backgroundColor: theme.card, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.label, { color: theme.muted }]}>Featured Album</Text>
          <Text style={[styles.featuredTitle, { color: theme.text }]}>
            {featuredItem.title}
          </Text>
          <Link
            href={`/${featuredItem.id}`}
            style={[styles.link, { color: theme.primary }]}
          >
            Open album details
          </Link>
        </View>
      )}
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
    borderWidth: StyleSheet.hairlineWidth,
    gap: Spacing.xs,
  },
  label: {
    fontSize: FontSize.body,
  },
  value: {
    fontSize: FontSize.hero,
    fontWeight: 'bold',
  },
  featuredTitle: {
    fontSize: FontSize.title,
    fontWeight: '600',
  },
  link: {
    marginTop: Spacing.xs,
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});