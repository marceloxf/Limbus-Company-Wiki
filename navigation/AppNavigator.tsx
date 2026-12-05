import React from 'react';
    import { View, Text } from 'react-native';
    import { NavigationContainer } from '@react-navigation/native';
    import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
    import { createNativeStackNavigator } from '@react-navigation/native-stack';
    import { RootStackParamList, TabParamList } from './types';
    import SettingsScreen from '../src/features/settings/SettingsScreen';
    import LoginScreen from '../src/features/auth/LoginScreen';
    import RegisterScreen from '../src/features/auth/RegisterScreen';

    const Tab = createBottomTabNavigator<TabParamList>();
    const Stack = createNativeStackNavigator<RootStackParamList>();

    function PlaceholderScreen({ title }: { title: string }) {
      return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <Text>{title}</Text>
        </View>
      );
    }

    const HomeScreen = () => <PlaceholderScreen title="Home Screen" />;
    const DatabaseScreen = () => <PlaceholderScreen title="Database Screen" />;
    const TeambuilderScreen = () => <PlaceholderScreen title="Teambuilder Screen" />;
    const IDDetailsScreen = () => <PlaceholderScreen title="ID Details Screen" />;
    const IDFinderScreen = () => <PlaceholderScreen title="ID Finder Screen" />;
    const EGOFinderScreen = () => <PlaceholderScreen title="EGO Finder Screen" />;

    function MainTabs() {
      return (
        <Tab.Navigator>
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Database" component={DatabaseScreen} />
          <Tab.Screen name="Teambuilder" component={TeambuilderScreen} />
          <Tab.Screen name="Settings" component={SettingsScreen} />
        </Tab.Navigator>
      );
    }

    export default function AppNavigator() {
      return (
        <NavigationContainer>
          <Stack.Navigator initialRouteName="MainTabs">
            <Stack.Screen
              name="MainTabs"
              component={MainTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen name="Login" component={LoginScreen}/>
            <Stack.Screen name="Register" component={RegisterScreen} />
            <Stack.Screen name="IDDetails" component={IDDetailsScreen} />
            <Stack.Screen name="IDFinder" component={IDFinderScreen} />
            <Stack.Screen name="EGOFinder" component={EGOFinderScreen} />
          </Stack.Navigator>
        </NavigationContainer>
      );
    }
