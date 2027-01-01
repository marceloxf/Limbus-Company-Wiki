import React, { useEffect, useState } from 'react';
import { View, Text, Switch, Pressable, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { onAuthStateChanged, type User } from 'firebase/auth';
import type { RootStackParamList } from '../../../navigation/types';
import { auth } from '../../firebase';
import { signOutUser } from '../auth/google';
import { useTheme } from '../../context/ThemeContext';
import { ScreenHeader } from '../../common/components/ScreenHeader';
import { SectionHeader } from '../../common/components/SectionHeader';
import { Card } from '../../common/components/Card';
import { PrimaryButton } from '../../common/components/PrimaryButton';
import type { FontScale } from '../../theme/typography';

export default function SettingsScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const {
    colors,
    typography,
    spacing,
    radius,
    isDark,
    toggleTheme,
    language,
    setLanguage,
    fontScale,
    setFontScale,
    notificationsEnabled,
    setNotificationsEnabled,
    alwaysShowSinLabels,
    setAlwaysShowSinLabels,
    t,
  } = useTheme();

  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  const fontOptions: { key: FontScale; label: string }[] = [
    { key: 'small', label: t('settings_font_small') },
    { key: 'normal', label: t('settings_font_normal') },
    { key: 'large', label: t('settings_font_large') },
  ];

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t('settings_title')}
        onPressManager={() => navigation.navigate('Login')}
      />

      <ScrollView
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
      >
        <View>
          <SectionHeader title={t('settings_section_display')} />
          <Card style={{ gap: spacing.md }}>
            <View style={styles.row}>
              <Text style={[typography.body, { color: colors.textPrimary }]}>
                {t('settings_dark_mode')}
              </Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ true: colors.primary, false: colors.surfaceHighlight }}
              />
            </View>

            <View style={styles.row}>
              <Text style={[typography.body, { color: colors.textPrimary }]}>
                {t('settings_language')}
              </Text>
              <View style={[styles.chips, { gap: spacing.sm }]}>
                {(['pt', 'en'] as const).map((lang) => {
                  const active = language === lang;
                  return (
                    <Pressable
                      key={lang}
                      onPress={() => setLanguage(lang)}
                      style={[
                        styles.chip,
                        {
                          borderRadius: radius.sm,
                          paddingVertical: spacing.xs,
                          paddingHorizontal: spacing.md,
                          backgroundColor: active ? colors.primary :
                          colors.surfaceElevated,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          typography.caption,
                          { color: active ? colors.onPrimary : colors.textPrimary },
                        ]}
                      >
                        {lang.toUpperCase()}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <Text style={[typography.caption, { color: colors.textMuted }]}>
              {t('settings_language_note')}
            </Text>

            <View style={styles.row}>
              <Text style={[typography.body, { color: colors.textPrimary }]}>
                {t('settings_font_size')}
              </Text>
              <View style={[styles.chips, { gap: spacing.xs }]}>
                {fontOptions.map((opt) => {
                  const active = fontScale === opt.key;
                  return (
                    <Pressable
                      key={opt.key}
                      onPress={() => setFontScale(opt.key)}
                      style={[
                        styles.chip,
                        {
                          borderRadius: radius.sm,
                          paddingVertical: spacing.xs,
                          paddingHorizontal: spacing.sm,
                          backgroundColor: active ? colors.primary :
                          colors.surfaceElevated,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          typography.caption,
                          { color: active ? colors.onPrimary : colors.textPrimary },
                        ]}
                      >
                        {opt.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </Card>
        </View>

        <View>
          <SectionHeader title={t('settings_section_accessibility')} />
          <Card>
            <View style={styles.row}>
              <Text style={[typography.body, { color: colors.textPrimary }]}>
                {t('settings_sin_labels')}
              </Text>
              <Switch
                value={alwaysShowSinLabels}
                onValueChange={setAlwaysShowSinLabels}
                trackColor={{ true: colors.primary, false: colors.surfaceHighlight }}
              />
            </View>
          </Card>
        </View>

        <View>
          <SectionHeader title={t('settings_section_notifications')} />
          <Card>
            <View style={styles.row}>
              <Text style={[typography.body, { color: colors.textPrimary }]}>
                {t('settings_notifications')}
              </Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ true: colors.primary, false: colors.surfaceHighlight }}
              />
            </View>
          </Card>
        </View>

        <View>
          <SectionHeader title={t('settings_section_account')} />
          {user ? (
            <PrimaryButton
              label={t('settings_logout')}
              onPress={signOutUser}
              style={{ backgroundColor: colors.danger }}
            />
          ) : (
            <PrimaryButton
              label={t('settings_go_login')}
              onPress={() => navigation.navigate('Login')}
            />
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  chips: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chip: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
