import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {NavigationContainer, DarkTheme, DefaultTheme,} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from './types';
import { useTheme } from '../src/context/ThemeContext';
import { ScreenHeader } from '../src/common/components/ScreenHeader';
import { Card } from '../src/common/components/Card';
import SettingsScreen from '../src/features/settings/SettingsScreen';
import { HomeScreen } from '../src/features/home/HomeScreen';
import LoginScreen from '../src/features/auth/LoginScreen';
import RegisterScreen from '../src/features/auth/RegisterScreen';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function PlaceholderScreen({ title }: { title: string }) {
  const { colors, typography, spacing, t } = useTheme();

  return (
    <View style={[styles.flex, { backgroundColor: colors.background }]}>
      <ScreenHeader title={title} />
      <View style={[styles.center, { padding: spacing.lg }]}>
        <Card>
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            {t('header_coming_soon')}
          </Text>
        </Card>
      </View>
    </View>
  );
}

const DatabaseScreen = () => {
  const { t } = useTheme();
  return <PlaceholderScreen title={t('tab_database')} />;
};
const TeambuilderScreen = () => {
  const { t } = useTheme();
  return <PlaceholderScreen title={t('tab_builder')} />;
};
const ProfileScreen = () => {
  const { t } = useTheme();
  return <PlaceholderScreen title={t('tab_profile')} />;
};

const IDDetailsScreen = () => <PlaceholderScreen title="ID Details" />;
const IDFinderScreen = () => <PlaceholderScreen title="ID Finder" />;
const EGOFinderScreen = () => <PlaceholderScreen title="EGO Finder" />;

//mais simples assim:
function getTabIcon(routeName: keyof TabParamList) {
    if (routeName === 'Home') return 'home-outline';
    if (routeName === 'Database') return 'library-outline';
    if (routeName === 'Teambuilder') return 'people-outline';
    if (routeName === 'Profile') return 'person-outline';
    return 'options-outline';
  }


function MainTabs() {
  const { colors, t } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarIcon: ({ color, size }) => (
          <Ionicons name={getTabIcon(route.name)} size={size} color={color} />
        ),
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{ tabBarLabel: t('tab_home') }}
      />
      <Tab.Screen
        name="Database"
        component={DatabaseScreen}
        options={{ tabBarLabel: t('tab_database') }}
      />
      <Tab.Screen
        name="Teambuilder"
        component={TeambuilderScreen}
        options={{ tabBarLabel: t('tab_builder') }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{ tabBarLabel: t('tab_profile') }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ tabBarLabel: t('tab_settings') }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors, isDark } = useTheme();

  const navigationTheme = useMemo(() => {
    const baseTheme = isDark ? DarkTheme : DefaultTheme;
    return {
      ...baseTheme,
      colors: {
        ...baseTheme.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        notification: colors.primary,
      },
    };
  }, [colors, isDark]);

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.textPrimary,
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />
        <Stack.Screen name="IDDetails" component={IDDetailsScreen} />
        <Stack.Screen name="IDFinder" component={IDFinderScreen} />
        <Stack.Screen name="EGOFinder" component={EGOFinderScreen} />
      </Stack.Navigator>
    </NavigationContainer>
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
