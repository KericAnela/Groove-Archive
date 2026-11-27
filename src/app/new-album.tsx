import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useTheme } from '@/hooks/use-theme';
import { FontSize, Radius, Spacing } from '@/constants/theme';

export default function NewAlbumModal() {
  const router = useRouter();
  const theme = useTheme();

  const closeModal = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Stack.Screen
        options={{
          title: 'Add Album',
          headerLeft: () => (
            <Pressable onPress={closeModal} hitSlop={8}>
              <Text style={[styles.headerAction, { color: theme.muted }]}>
                Cancel
              </Text>
            </Pressable>
          ),
        }}
      />

      <View
        style={[
          styles.card,
          { backgroundColor: theme.card, borderColor: theme.border },
        ]}
      >
        <Text style={[styles.title, { color: theme.text }]}>
          Add Physical Release
        </Text>
        <Text style={[styles.body, { color: theme.muted }]}>
          This is just a placeholder screen.
        </Text>

        <Pressable
          onPress={closeModal}
          style={[styles.doneButton, { backgroundColor: theme.primary }]}
        >
          <Text style={[styles.doneText, { color: theme.onPrimary }]}>
            Done
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.lg,
  },
  card: {
    padding: Spacing.md,
    borderRadius: Radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    gap: Spacing.sm,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
  },
  body: {
    fontSize: FontSize.body,
  },
  headerAction: {
    fontSize: FontSize.body,
    fontWeight: '500',
  },
  doneButton: {
    marginTop: Spacing.xs,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.sm,
    alignItems: 'center',
  },
  doneText: {
    fontSize: FontSize.body,
    fontWeight: '600',
  },
});