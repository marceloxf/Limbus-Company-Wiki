import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface CardProps extends ViewProps {
  shadow?: boolean;
}

export function Card({ shadow = false, style, children, ...rest }: CardProps) {
  const { colors, isDark, spacing, radius } = useTheme();

  const cardStyle = [
    styles.base,
    {
      backgroundColor: shadow ? colors.surfaceElevated : colors.surface,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
    },
    shadow && !isDark ? [styles.lightShadow, { shadowColor: colors.shadow }] : undefined,
    style,
  ];

  return (
    <View style={cardStyle} {...rest}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderWidth: 1,
  },
  lightShadow: {
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
});
