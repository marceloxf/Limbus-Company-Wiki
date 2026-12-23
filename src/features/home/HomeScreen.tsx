import React, { useEffect, useState } from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../../firebase';
import { useTheme } from '../../context/ThemeContext';
import { signOutUser } from '../auth/google';
import { Card } from '../../common/components/Card';
import { PrimaryButton } from '../../common/components/PrimaryButton';
import { ScreenHeader } from '../../common/components/ScreenHeader';

export function HomeScreen() {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const { colors, typography, spacing } = useTheme();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Home" />
      <View style={[styles.center, { padding: spacing.lg }]}>
        <Card style={{ gap: spacing.md, width: '100%' }}>
          {user && (
            <>
              {user.photoURL && (
                <Image
                  source={{ uri: user.photoURL }}
                  style={[styles.avatar, { borderColor: colors.border }]}
                />
              )}
              <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
                {user.displayName || 'Unknown'}
              </Text>
              <Text style={[typography.body, { color: colors.textSecondary }]}>
                {user.email}
              </Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                Login method: {user.providerData[0]?.providerId ?? 'Unknown'}
              </Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                Created: {user.metadata.creationTime ?? 'Unknown'}
              </Text>
              {/* Isto é temporário, foi só para fazer de acordo com o lab
                  Provavelmente depois vamos trocar isto para por no perfil ou wtv*/}
              <PrimaryButton label="Sign out" onPress={signOutUser} />
            </>
          )}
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
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    alignSelf: 'center',
  },
});