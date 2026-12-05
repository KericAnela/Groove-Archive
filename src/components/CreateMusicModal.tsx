import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EMPTY_MUSIC_FORM, MusicForm } from '@/components/MusicForm';
import { FontSize, Spacing } from '@/constants/theme';
import { saveMusic, type NewMusicInput } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';

type CreateMusicModalProps = {
  visible: boolean;
  onClose: () => void;
};

export function CreateMusicModal({ visible, onClose }: CreateMusicModalProps) {
  const theme = useTheme();

  async function handleCreateSubmit(payload: NewMusicInput) {
    await saveMusic(payload);
    onClose();
  }

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView
        edges={['top', 'bottom']}
        style={[styles.container, { backgroundColor: theme.background }]}
      >
        <View style={[styles.header, { borderBottomColor: theme.border }]}>
          <Text style={[styles.headerTitle, { color: theme.text }]}>
            Add Music
          </Text>
        </View>

        <MusicForm
          initialValues={EMPTY_MUSIC_FORM}
          submitLabel="Save"
          onSubmit={handleCreateSubmit}
          onCancel={onClose}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    borderBottomWidth: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: FontSize.title - 2,
    fontWeight: '700',
  },
});