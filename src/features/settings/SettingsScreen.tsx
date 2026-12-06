import React, { useState } from 'react';
import { View, Text, Switch, Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

export default function SettingsScreen() {
  const {
    colors,
    typography,
    spacing,
    radius,
    isDark,
    toggleTheme,
  } = useTheme();
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');
  const [notifications, setNotifications] = useState(true);

  const isPt = language === 'pt';

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.background,
          padding: spacing.xl,
          gap: spacing.xl,
        },
      ]}
    >
      <Text style={[typography.screenTitle, { color: colors.textPrimary }]}>
        {isPt ? 'Configurações' : 'Settings'}
      </Text>

      <View style={styles.row}>
        <Text style={[typography.body, { color: colors.textPrimary }]}>
          {isPt ? 'Idioma' : 'Language'}
        </Text>
        <View style={[styles.buttons, { gap: spacing.sm }]}>
          <Pressable
            onPress={() => setLanguage('pt')}
            style={[
              styles.button,
              {
                borderRadius: radius.sm,
                paddingVertical: spacing.xs,
                paddingHorizontal: spacing.lg,
                backgroundColor: isPt ? colors.primary : colors.surfaceElevated,
              },
            ]}
          >
            <Text
              style={[
                typography.caption,
                { color: isPt ? colors.onPrimary : colors.textPrimary },
              ]}
            >
              PT
            </Text>
          </Pressable>
          <Pressable
            onPress={() => setLanguage('en')}
            style={[
              styles.button,
              {
                borderRadius: radius.sm,
                paddingVertical: spacing.xs,
                paddingHorizontal: spacing.lg,
                backgroundColor: !isPt ? colors.primary : colors.surfaceElevated,
              },
            ]}
          >
            <Text
              style={[
                typography.caption,
                { color: !isPt ? colors.onPrimary : colors.textPrimary },
              ]}
            >
              EN
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.row}>
        <Text style={[typography.body, { color: colors.textPrimary }]}>
          {isPt ? 'Modo escuro' : 'Dark mode'}
        </Text>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ true: colors.primary, false: colors.surfaceHighlight }}
        />
      </View>

      <View style={styles.row}>
        <Text style={[typography.body, { color: colors.textPrimary }]}>
          {isPt ? 'Notificações' : 'Notifications'}
        </Text>
        <Switch
          value={notifications}
          onValueChange={setNotifications}
          trackColor={{ true: colors.primary, false: colors.surfaceHighlight }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  buttons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
