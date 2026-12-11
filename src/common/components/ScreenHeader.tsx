import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../context/ThemeContext';

interface ScreenHeaderProps {
title: string;
subtitle?: string;
onBack?: () => void;
showManagerBadge?: boolean;
onPressManager?: () => void;
}

export function ScreenHeader({
title,
subtitle,
onBack,
showManagerBadge = true,
onPressManager,
}: ScreenHeaderProps) {
const { colors, typography, spacing, radius, t } = useTheme();
const insets = useSafeAreaInsets();

return (
<View
    style={[
    styles.container,
    {
        backgroundColor: colors.surface,
        borderBottomColor: colors.border,
        paddingTop: insets.top + spacing.sm,
        paddingBottom: spacing.md,
        paddingHorizontal: spacing.lg,
        gap: spacing.md,
    },
    ]}
>
    <View style={styles.titleBlock}>
    <Text
        style={[typography.badge, { color: colors.textMuted }]}
        numberOfLines={1}
    >
        {subtitle ?? t('header_subtitle')}
    </Text>
    <Text
        style={[typography.screenTitle, { color: colors.textPrimary }]}
        numberOfLines={1}
    >
        {title}
    </Text>
    </View>

    {showManagerBadge && (
    <Pressable
        onPress={onPressManager}
        disabled={!onPressManager}
        style={styles.managerBox}
    >
    </Pressable>
    )}
</View>
);
}

const styles = StyleSheet.create({
container: {
flexDirection: 'row',
alignItems: 'center',
borderBottomWidth: 1,
},
iconBox: {
width: 36,
height: 36,
borderWidth: 1,
justifyContent: 'center',
alignItems: 'center',
},
titleBlock: {
flex: 1,
},
managerBox: {
alignItems: 'flex-end',
},
});
