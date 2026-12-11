import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface SectionHeaderProps {
  title: string;
  rightText?: string;
}

export function SectionHeader({ title, rightText }: SectionHeaderProps) {
  const { colors, typography, spacing } = useTheme();

  return (
    <View style={[styles.container, { marginBottom: spacing.sm }]}>
      <View style={[styles.left, { gap: spacing.sm }]}>
        <View style={[styles.accentBar, { backgroundColor: colors.primary }]} />
        <Text style={[typography.sectionHeader, { color: colors.textSecondary }]}>
          {title}
        </Text>
      </View>
      {rightText && (
        <Text style={[typography.caption, { color: colors.textMuted }]}>
          {rightText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  accentBar: {
    width: 3,
    height: 14,
    borderRadius: 1.5,
  },
});
