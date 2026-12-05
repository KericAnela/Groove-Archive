import React, { useId, type ComponentRef, type Ref } from 'react';
import { StyleSheet, Text, TextInput, useColorScheme, View, type TextInputProps, } from 'react-native';
import { Colors, FontSize, Radius, Spacing } from '@/constants/theme';

export type TextInputInstance = ComponentRef<typeof TextInput>;

export type FormFieldProps = TextInputProps & {
  label: string;
  error?: string;
  ref?: Ref<TextInputInstance>;
};

export function FormField({
  label,
  error,
  ref,
  style,
  placeholderTextColor,
  ...inputProps
}: FormFieldProps) {
  const scheme = useColorScheme() === 'dark' ? 'dark' : 'light';
  const theme = Colors[scheme];
  const labelId = useId();
  const errorId = useId();

  const hasError = Boolean(error && error.trim().length > 0);
  const borderColor = hasError ? theme.danger : theme.border;

  return (
    <View style={styles.container}>
      <Text
        nativeID={labelId}
        style={[styles.label, { color: theme.text }]}
      >
        {label}
      </Text>

      <TextInput
        ref={ref}
        accessibilityLabelledBy={labelId}
        placeholderTextColor={placeholderTextColor ?? theme.muted}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.card,
            borderColor,
          },
          style,
        ]}
        {...inputProps}
      />

      {hasError ? (
        <Text
          nativeID={errorId}
          accessibilityLiveRegion="polite"
          style={[styles.errorText, { color: theme.danger }]}
        >
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: FontSize.small + 1,
    fontWeight: '600',
    marginBottom: Spacing.xs + 2,
  },
  input: {
    minHeight: 48,
    borderWidth: 1.5,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 4,
    fontSize: FontSize.body,
  },
  errorText: {
    marginTop: Spacing.xs + 2,
    fontSize: FontSize.small,
    lineHeight: 18,
    fontWeight: '500',
  },
});