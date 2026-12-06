import React from 'react';
import { TouchableOpacity, Text, StyleSheet, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface PrimaryButtonProps extends TouchableOpacityProps {
  label: string;
}

export function PrimaryButton({ label, style, ...rest }: PrimaryButtonProps) {
  const { colors, typography, spacing, radius } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      style={[
        styles.button,
        {
          backgroundColor: colors.primary,
          borderRadius: radius.md,
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.md,
        },
        style,
      ]}
      {...rest}
    >
      <Text style={[typography.cardTitle, styles.label, { color: colors.onPrimary }]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  label: {
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
