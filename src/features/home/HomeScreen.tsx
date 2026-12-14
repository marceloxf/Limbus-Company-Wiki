import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Card } from '../../common/components/Card';
import { SectionHeader } from '../../common/components/SectionHeader';
import { ScreenHeader } from '../../common/components/ScreenHeader';

export function HomeScreen() {
  const { colors, typography, spacing } = useTheme();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
          <ScreenHeader title="Home" />
          <View style={[styles.center, { padding: spacing.lg }]}>
            <Card>
            </Card>
          </View>
        </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});