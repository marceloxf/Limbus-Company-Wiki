import React, { useMemo } from 'react';
import { View, Text } from 'react-native';
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList, TabParamList } from './types';
import { useTheme } from '../src/context/ThemeContext';
import SettingsScreen from '../src/features/settings/SettingsScreen';
import { HomeScreen } from '../src/features/home/HomeScreen';
import LoginScreen from '../src/features/auth/LoginScreen';
import RegisterScreen from '../src/features/auth/RegisterScreen';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function PlaceholderScreen({ title }: { title: string }) {
  const { colors, typography } = useTheme();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors.background,
      }}
    >
      <Text style={[typography.body, { color: colors.textPrimary }]}>
        {title}
      </Text>
    </View>
  );
}

const DatabaseScreen = () => <PlaceholderScreen title="Database Screen" />;
const TeambuilderScreen = () => <PlaceholderScreen title="Teambuilder Screen" />;
const IDDetailsScreen = () => <PlaceholderScreen title="ID Details Screen" />;
const IDFinderScreen = () => <PlaceholderScreen title="ID Finder Screen" />;
const EGOFinderScreen = () => <PlaceholderScreen title="EGO Finder Screen" />;

function MainTabs() {
  const { colors } = useTheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        headerStyle: {
          backgroundColor: colors.surface,
        },
        headerTintColor: colors.textPrimary,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Database" component={DatabaseScreen} />
      <Tab.Screen name="Teambuilder" component={TeambuilderScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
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
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Register" component={RegisterScreen} />
        <Stack.Screen name="IDDetails" component={IDDetailsScreen} />
        <Stack.Screen name="IDFinder" component={IDFinderScreen} />
        <Stack.Screen name="EGOFinder" component={EGOFinderScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
