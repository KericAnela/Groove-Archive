import { useHeaderHeight } from 'expo-router/react-navigation';
import React, { useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { FilterChip } from '@/components/FilterChip';
import { FormField, type TextInputInstance } from '@/components/FormField';
import { FontSize, Radius, Spacing } from '@/constants/theme';
import type { NewMusicInput } from '@/data/api';
import { useTheme } from '@/hooks/use-theme';
import type { Format, Music } from '@/types';
import { validate } from '@/utils/validate';

export type MusicFormValues = {
  title: string;
  artist: string;
  releaseYear: string;
  format: Format | null;
  rating: string;
  condition: string;
  image: string;
  notes: string;
};

export const EMPTY_MUSIC_FORM: MusicFormValues = {
  title: '',
  artist: '',
  releaseYear: '',
  format: null,
  rating: '',
  condition: '3',
  image: '',
  notes: '',
};

export function musicToFormValues(item: Music): MusicFormValues {
  return {
    title: item.title ?? '',
    artist: item.artist ?? '',
    releaseYear: item.releaseYear ? String(item.releaseYear) : '',
    format: item.format ?? null,
    rating: item.rating !== undefined && item.rating !== null ? String(item.rating) : '',
    condition: item.condition !== undefined && item.condition !== null ? String(item.condition) : '3',
    image: item.image ?? '',
    notes: item.notes ?? '',
  };
}

function parseDecimal(raw: string): number {
  return Number(raw.trim().replace(',', '.'));
}

function formValuesToMusicInput(
  values: MusicFormValues,
  includeNotes: boolean
): NewMusicInput {
  const trimmedImage = values.image.trim();
  const trimmedNotes = includeNotes ? values.notes.trim() : '';

  return {
    title: values.title.trim(),
    artist: values.artist.trim(),
    releaseYear: values.releaseYear.trim(),
    format: values.format ?? 'Vinyl',
    rating: parseDecimal(values.rating),
    condition: parseDecimal(values.condition),
    image: trimmedImage.length > 0 ? trimmedImage : null,
    ...(trimmedNotes.length > 0 ? { notes: trimmedNotes } : { notes: undefined }),
  };
}

function useSafeHeaderHeight(): number {
  try {
    return useHeaderHeight();
  } catch {
    return 0;
  }
}

const FORMAT_OPTIONS: Format[] = ['Vinyl', 'Cassette', 'CD'];
const CONDITION_OPTIONS = ['1', '2', '3', '4', '5'] as const;

export type MusicFormProps = {
  initialValues: MusicFormValues;
  submitLabel: string;
  onSubmit: (payload: NewMusicInput) => Promise<void> | void;
  onCancel?: () => void;
};

export function MusicForm({
  initialValues,
  submitLabel,
  onSubmit,
  onCancel,
}: MusicFormProps) {
  const theme = useTheme();
  const headerHeight = useSafeHeaderHeight();

  const [values, setValues] = useState<MusicFormValues>(initialValues);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showNotes, setShowNotes] = useState(Boolean(initialValues.notes));
  const [saving, setSaving] = useState(false);

  const errors = validate(values);

  const artistRef = useRef<TextInputInstance>(null);
  const imageRef = useRef<TextInputInstance>(null);
  const notesRef = useRef<TextInputInstance>(null);
  const yearRef = useRef<TextInputInstance>(null);
  const ratingRef = useRef<TextInputInstance>(null);

  function setField<K extends keyof MusicFormValues>(
    key: K,
    value: MusicFormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleToggleNotes(nextValue: boolean) {
    setShowNotes(nextValue);
    if (!nextValue) {
      setField('notes', '');
    }
  }

  async function handlePressSave() {
    if (saving) return;

    setHasSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setSaving(true);
    try {
      const payload = formValuesToMusicInput(values, showNotes);
      await onSubmit(payload);
    } finally {
      setSaving(false);
    }
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.topBar, { borderBottomColor: theme.border }]}>
        {onCancel ? (
          <Pressable onPress={onCancel} disabled={saving} hitSlop={8}>
            <Text
              style={[
                styles.actionText,
                { color: theme.muted, opacity: saving ? 0.5 : 1 },
              ]}
            >
              Cancel
            </Text>
          </Pressable>
        ) : (
          <View />
        )}

        <Pressable
          onPress={handlePressSave}
          disabled={saving}
          hitSlop={8}
          style={[
            styles.submitButton,
            { backgroundColor: theme.primary, opacity: saving ? 0.8 : 1 },
          ]}
        >
          {saving ? (
            <ActivityIndicator size="small" color={theme.onPrimary} />
          ) : (
            <Text style={[styles.submitText, { color: theme.onPrimary }]}>
              {submitLabel}
            </Text>
          )}
        </Pressable>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? headerHeight : 0}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={
            Platform.OS === 'ios' ? 'interactive' : 'on-drag'
          }
        >
          <FormField
            label="Title"
            placeholder="Album or release title"
            value={values.title}
            onChangeText={(text) => setField('title', text)}
            error={hasSubmitted ? errors.title : undefined}
            keyboardType="default"
            autoCapitalize="words"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => artistRef.current?.focus()}
          />

          <FormField
            ref={artistRef}
            label="Artist"
            placeholder="Artist or band name"
            value={values.artist}
            onChangeText={(text) => setField('artist', text)}
            error={hasSubmitted ? errors.artist : undefined}
            keyboardType="default"
            autoCapitalize="words"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => imageRef.current?.focus()}
          />

          <FormField
            ref={imageRef}
            label="Image"
            placeholder="https://... or local URI (optional)"
            value={values.image}
            onChangeText={(text) => setField('image', text)}
            keyboardType="url"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="done"
            submitBehavior="blurAndSubmit"
          />

          <View style={styles.choiceGroup}>
            <Text style={[styles.choiceLabel, { color: theme.text }]}>
              Format
            </Text>
            <View style={styles.chipRow}>
              {FORMAT_OPTIONS.map((option) => (
                <FilterChip
                  key={option}
                  label={option}
                  selected={values.format === option}
                  onPress={() => setField('format', option)}
                />
              ))}
            </View>
            {hasSubmitted && errors.format ? (
              <Text style={[styles.inlineError, { color: theme.danger }]}>
                {errors.format}
              </Text>
            ) : null}
          </View>

          <View style={styles.choiceGroup}>
            <Text style={[styles.choiceLabel, { color: theme.text }]}>
              Condition
            </Text>
            <View style={styles.chipRow}>
              {CONDITION_OPTIONS.map((grade) => (
                <FilterChip
                  key={grade}
                  label={grade}
                  selected={values.condition === grade}
                  onPress={() => setField('condition', grade)}
                />
              ))}
            </View>
            {hasSubmitted && errors.condition ? (
              <Text style={[styles.inlineError, { color: theme.danger }]}>
                {errors.condition}
              </Text>
            ) : null}
          </View>

          <View style={styles.switchRow}>
            <Text style={[styles.choiceLabel, { color: theme.text }]}>
              Add pressing / shelf notes
            </Text>
            <Switch
              value={showNotes}
              onValueChange={handleToggleNotes}
              trackColor={{ false: theme.border, true: theme.primary }}
              thumbColor={theme.onPrimary}
            />
          </View>

          {showNotes ? (
            <FormField
              ref={notesRef}
              label="Notes"
              placeholder="Pressing notes, catalog #, shelf..."
              value={values.notes}
              onChangeText={(text) => setField('notes', text)}
              keyboardType="default"
              autoCapitalize="sentences"
              returnKeyType="done"
              submitBehavior="blurAndSubmit"
            />
          ) : null}

          <FormField
            ref={yearRef}
            label="Release Year"
            placeholder="e.g. 1977 or YYYY-MM-DD"
            value={values.releaseYear}
            onChangeText={(text) => setField('releaseYear', text)}
            error={hasSubmitted ? errors.releaseYear : undefined}
            keyboardType="number-pad"
            maxLength={10}
            returnKeyType="done"
          />

          <FormField
            ref={ratingRef}
            label="Rating"
            placeholder="e.g. 4.5 or 11,5"
            value={values.rating}
            onChangeText={(text) => setField('rating', text)}
            error={hasSubmitted ? errors.rating : undefined}
            keyboardType="decimal-pad"
            returnKeyType="done"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
  },
  actionText: {
    fontSize: FontSize.body,
    fontWeight: '500',
  },
  submitButton: {
    minWidth: 84,
    minHeight: 38,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitText: {
    fontSize: FontSize.body - 1,
    fontWeight: '700',
  },
  scrollContent: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl * 2,
  },
  choiceGroup: {
    marginBottom: Spacing.md,
  },
  choiceLabel: {
    fontSize: FontSize.small + 1,
    fontWeight: '600',
    marginBottom: Spacing.xs + 2,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  inlineError: {
    marginTop: Spacing.xs + 2,
    fontSize: FontSize.small,
    lineHeight: 18,
    fontWeight: '500',
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },
});