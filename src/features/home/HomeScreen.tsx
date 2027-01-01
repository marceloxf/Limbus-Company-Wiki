import React, { useEffect, useState } from 'react';
import {
  Image,
  ImageBackground,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../../firebase';
import { useTheme } from '../../context/ThemeContext';
import { SEED_IDENTITIES } from '../database/seed';
import { ScreenHeader } from '../../common/components/ScreenHeader';
import { SectionHeader } from '../../common/components/SectionHeader';
import { Card } from '../../common/components/Card';
import type { RootStackParamList, TabParamList } from '../../../navigation/types';
import {
  fetchSteamPlayerCount,
  formatCountdown,
  getNextMaintenanceDate,
} from './homeHelpers';
import type { TranslationKey } from '../../i18n';

const HERO_BANNER = require('../../assets/home-banner.webp');

// os slides do carrossel (o primeiro fiz igualzinho ao figma)
// ainda falta as traduções mas eu tou TÃO FARTO DISTO (se quiserem fazer)

//marcelo comes to the rescue(not realy)😊
const DOSSIER_SLIDES: {
  id: string;
  tagKey: TranslationKey;
  titleKey: TranslationKey;
  subtitleKey: TranslationKey;
  ctaKey: TranslationKey;
  tab: keyof TabParamList;
}[] = [
    {
      id: 'city',
      tagKey: 'home_slide1_tag',
      titleKey: 'home_slide1_title',
      subtitleKey: 'home_slide1_subtitle',
      ctaKey: 'home_slide1_cta',
      tab: 'Database',
    },
    {
      id: 'team',
      tagKey: 'home_slide2_tag',
      titleKey: 'home_slide2_title',
      subtitleKey: 'home_slide2_subtitle',
      ctaKey: 'home_slide2_cta',
      tab: 'Teambuilder',
    },
    {
      id: 'profile',
      tagKey: 'home_slide3_tag',
      titleKey: 'home_slide3_title',
      subtitleKey: 'home_slide3_subtitle',
      ctaKey: 'home_slide3_cta',
      tab: 'Profile',
    },
  ];

export function HomeScreen() {
  const { width } = useWindowDimensions();
  const stackNav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const tabNav = useNavigation<BottomTabNavigationProp<TabParamList>>();
  const { colors, typography, spacing, radius, language, t } = useTheme();

  const [user, setUser] = useState<User | null>(auth.currentUser);
  const [playerCount, setPlayerCount] = useState<number | null>(null);
  const [countdown, setCountdown] = useState('--:--:--');
  const [slideIndex, setSlideIndex] = useState(0);

  const slideWidth = Math.max(240, width - spacing.lg * 2);
  const featured = SEED_IDENTITIES[0];
  const currentSlide = DOSSIER_SLIDES[slideIndex];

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

  function nextSlide() {
    setSlideIndex((prev) => (prev + 1) % DOSSIER_SLIDES.length);
  }

  function prevSlide() {
    setSlideIndex((prev) =>
      prev === 0 ? DOSSIER_SLIDES.length - 1 : prev - 1
    );
  }

  function handleManagerPress() {
    if (user) {
      tabNav.navigate('Profile');
    } else {
      stackNav.navigate('Login');
    }
  }

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader
        title={t('home_title')}
        onPressManager={handleManagerPress}
      />

      <ScrollView
        contentContainerStyle={{
          padding: spacing.lg,
          gap: spacing.lg,
          paddingBottom: spacing.xl,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* A parte do bem-vindo */}
        <View style={styles.welcomeRow}>
          <View style={styles.flex}>
            <Text style={[typography.screenTitle, { color: colors.textPrimary }]}>
              {t('home_welcome')}
            </Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
              {user?.displayName
                ? user.displayName + ' - ' + t('home_subtitle')
                : t('home_subtitle')}
            </Text>
          </View>
          <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>
            LCB / 01
          </Text>
        </View>

        {/* O dossier (ele troca os slides por setas mas talvez no futuro, se der 
            trocamos por dar slide mesmo no telemóvel*/}
        <View style={{ gap: spacing.sm }}>
          <ImageBackground
            source={HERO_BANNER}
            resizeMode="cover"
            style={[
              styles.banner,
              {
                width: slideWidth,
                borderColor: colors.border,
                borderRadius: radius.sm,
              },
            ]}
            imageStyle={styles.bannerImage}
          >
            <View style={[styles.bannerOverlay, { padding: spacing.md }]}>
              <Text style={[typography.caption, { color: colors.accentGold, fontWeight: '700' }]}>
                {t(currentSlide.tagKey)}
              </Text>

              <Text style={styles.bannerTitle}>{t(currentSlide.titleKey)}</Text>

              <Text style={styles.bannerSub}>{t(currentSlide.subtitleKey)}</Text>

              <View style={styles.bannerBottomRow}>
                <Pressable
                  onPress={() => tabNav.navigate(currentSlide.tab)}
                  style={styles.bannerCta}
                >
                  <Text style={styles.bannerCtaText}>{t(currentSlide.ctaKey)}</Text>
                  <Ionicons name="arrow-forward" size={14} color={colors.primary} />
                </Pressable>

                <View style={styles.bannerArrows}>
                  <Pressable onPress={prevSlide} style={styles.arrowBtn} hitSlop={8}>
                    <Ionicons name="chevron-back" size={16} color="#F2F2F5" />
                  </Pressable>
                  <Pressable onPress={nextSlide} style={styles.arrowBtn} hitSlop={8}>
                    <Ionicons name="chevron-forward" size={16} color="#F2F2F5" />
                  </Pressable>
                </View>
              </View>
            </View>
          </ImageBackground>

          <View style={styles.bannerFooter}>
            <View style={styles.dotsRow}>
              {DOSSIER_SLIDES.map((slide, index) => (
                <Pressable key={slide.id} onPress={() => setSlideIndex(index)} hitSlop={8}>
                  <View
                    style={[
                      styles.dot,
                      {
                        width: index === slideIndex ? 24 : 8,
                        backgroundColor:
                          index === slideIndex ? colors.primary : colors.border,
                      },
                    ]}
                  />
                </Pressable>
              ))}
            </View>
            <Text style={[typography.caption, { color: colors.textMuted }]}>
              {t('home_preview_data')}
            </Text>
          </View>
        </View>

        {/* Steam e o timer de manutenção */}
        <View>
          <SectionHeader title={t('home_section_telemetry')} />
          <View style={[styles.row, { gap: spacing.sm }]}>
            <Card style={[styles.flex, { gap: spacing.xs }]}>
              <View style={styles.labelRow}>
                {/* estes icones são o que tão no figma, se quiserem mudar estão à vontade */}
                <Ionicons name="pulse-outline" size={15} color={colors.primary} />
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  {t('home_steam_players')}
                </Text>
              </View>
              <Text style={[typography.cardTitle, styles.metricValue, { color: colors.textPrimary }]}>
                {playerCount !== null ? playerCount.toLocaleString(language === 'pt' ? 'pt-PT' : 'en-US') : '---'}
              </Text>
            </Card>

            <Card style={[styles.flex, { gap: spacing.xs }]}>
              <View style={styles.labelRow}>
                <Ionicons name="timer-outline" size={15} color={colors.accentGold} />
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  {t('home_maintenance_in')}
                </Text>
              </View>
              <Text style={[typography.cardTitle, styles.metricValue, { color: colors.accentGold }]}>
                {countdown}
              </Text>
            </Card>
          </View>
        </View>

        {/* Parte das operações (teambuilder, catalog e perfil*/}
        <View>
          <SectionHeader title={t('home_section_operations')} />
          <View style={[styles.row, { gap: spacing.sm }]}>
            <Pressable
              onPress={() => tabNav.navigate('Teambuilder')}
              style={[
                styles.opCard,
                {
                  backgroundColor: 'rgba(217, 56, 58, 0.14)',
                  borderColor: colors.primary,
                  borderRadius: radius.sm,
                },
              ]}
            >
              <Ionicons name="people-outline" size={22} color={colors.primary} />
              <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '600' }]}>
                {t('tab_builder')}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => tabNav.navigate('Database')}
              style={[
                styles.opCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radius.sm,
                },
              ]}
            >
              <Ionicons name="library-outline" size={22} color={colors.textSecondary} />
              <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '600' }]}>
                {t('tab_database')}
              </Text>
            </Pressable>

            <Pressable
              onPress={() => tabNav.navigate('Profile')}
              style={[
                styles.opCard,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radius.sm,
                },
              ]}
            >
              <Ionicons name="person-outline" size={22} color={colors.textSecondary} />
              <Text style={[typography.caption, { color: colors.textPrimary, fontWeight: '600' }]}>
                {t('tab_profile')}
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Isto é onde aparece o personagem (precisamos mudar isto no futuro) */}
        {featured && (
          <View>
            <SectionHeader title={t('home_section_dossier')} />
            <Pressable onPress={() => stackNav.navigate('IDDetails', { id: featured.id })}>
              <Card style={[styles.dossierCard, { gap: spacing.md }]}>
                <Image
                  source={{ uri: featured.artworkUptie3 }}
                  style={[
                    styles.dossierImage,
                    { borderColor: colors.border, borderRadius: radius.sm },
                  ]}
                />
                <View style={styles.flex}>
                  <View style={styles.dossierTopRow}>
                    <Text style={[typography.caption, { color: colors.accentGold, fontWeight: '700' }]}>
                      {featured.rarity + ' / ' + (featured.faction ?? featured.sinnerName).toUpperCase()}
                    </Text>
                    <Ionicons
                      name="arrow-up-outline"
                      size={14}
                      color={colors.primary}
                      style={{ transform: [{ rotate: '45deg' }] }}
                    />
                  </View>
                  <Text style={[typography.cardTitle, { color: colors.textPrimary }]}>
                    {featured.sinnerName}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={1}>
                    {featured.name}
                  </Text>
                  <Text style={[typography.caption, { color: colors.sins[featured.mainSin] }]}>
                    {t(`sin_${featured.mainSin}`) + ' / ' + t(`damage_${featured.mainDamage}`)}
                  </Text>
                </View>
              </Card>
            </Pressable>
          </View>
        )}

        {/* esta parte não sei se querem deixar, mas adicionei pq tava no figma*/}
        <Pressable onPress={() => tabNav.navigate('Database')}>
          <Card style={[styles.libraryRow, { gap: spacing.md }]}>
            <Ionicons name="document-text-outline" size={18} color={colors.textSecondary} />
            <View style={styles.flex}>
              <Text style={[typography.body, { color: colors.textPrimary, fontWeight: '700' }]}>
                {t('home_library_title')}
              </Text>
              <Text style={[typography.caption, { color: colors.textMuted }]}>
                {t('home_library_subtitle')}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={16} color={colors.textSecondary} />
          </Card>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  welcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  banner: {
    aspectRatio: 16 / 9,
    minHeight: 190,
    maxHeight: 300,
    borderWidth: 1,
    overflow: 'hidden',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  bannerOverlay: {
    flex: 1,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(14, 14, 17, 0.56)',
  },
  bannerTitle: {
    color: '#F2F2F5',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '800',
  },
  bannerSub: {
    color: '#D0D0D8',
    fontSize: 13,
  },
  bannerBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bannerCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  bannerCtaText: {
    color: '#F2F2F5',
    fontSize: 13,
    fontWeight: '700',
  },
  bannerArrows: {
    flexDirection: 'row',
    gap: 6,
  },
  arrowBtn: {
    width: 30,
    height: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    backgroundColor: 'rgba(14, 14, 17, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bannerFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  dot: {
    height: 3,
  },
  row: {
    flexDirection: 'row',
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  opCard: {
    flex: 1,
    borderWidth: 1,
    paddingVertical: 16,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  dossierCard: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dossierImage: {
    width: 76,
    height: 76,
    borderWidth: 1,
  },
  dossierTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  libraryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
