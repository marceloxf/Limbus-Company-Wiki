import React, { useEffect, useState } from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../../firebase';
import { useTheme } from '../../context/ThemeContext';
import { signOutUser } from '../auth/google';
import { Card } from '../../common/components/Card';
import { PrimaryButton } from '../../common/components/PrimaryButton';
import { ScreenHeader } from '../../common/components/ScreenHeader';
import {
  fetchSteamPlayerCount,
  getNextMaintenanceDate,
  formatCountdown,
} from './homeHelpers';
import { Ionicons } from '@expo/vector-icons';

export function HomeScreen() {
  const [user, setUser] = useState<User | null>(auth.currentUser);
  const { colors, typography, spacing } = useTheme();
  const [playerCount, setPlayerCount] = useState<number | null>(null);
  const [countdown, setCountdown] = useState<string>('--:--:--');
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    fetchSteamPlayerCount().then((count) => setPlayerCount(count));

    const target = getNextMaintenanceDate();
    const updateTimer = () => setCountdown(formatCountdown(target));
    updateTimer();

    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);


  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title="Home" />
      <View style={[styles.content, { padding: spacing.lg }]}>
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
        <View style={[styles.row, { gap: spacing.md }]}>
          <Card style={[styles.halfCard, { gap: spacing.xs }]}>
            <View style={styles.labelRow}>
              {/* estes icones são o que tão no figma, se quiserem mudar podem à vontade */}
              <Ionicons name="pulse-outline" size={16} color="#C93A3A" />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                Steam Players
              </Text>
            </View>
            <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
              {playerCount !== null ? playerCount.toLocaleString('en-US') : '---'}
            </Text>
          </Card>

          <Card style={[styles.halfCard, { gap: spacing.xs }]}>
            <View style={styles.labelRow}>
              <Ionicons name="timer-outline" size={16} color="#F2B705" />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                Maintenance In
              </Text>
            </View>
            <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
              {countdown}
            </Text>
          </Card>
        </View>
      </View >
    </View >
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  halfCard: {
    flex: 1,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    alignSelf: 'center',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});