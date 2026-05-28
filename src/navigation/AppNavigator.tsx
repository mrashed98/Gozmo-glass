import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Colors } from '../theme';

import { TabNavigator } from './TabNavigator';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { AuthWelcomeScreen } from '../screens/auth/AuthWelcomeScreen';
import { AuthPhoneScreen } from '../screens/auth/AuthPhoneScreen';
import { AuthOTPScreen } from '../screens/auth/AuthOTPScreen';
import { AuthEmailScreen } from '../screens/auth/AuthEmailScreen';
import { AuthAgeScreen } from '../screens/auth/AuthAgeScreen';
import { AuthUsernameScreen } from '../screens/auth/AuthUsernameScreen';
import { GameDetailScreen } from '../screens/play/GameDetailScreen';
import { LobbyScreen } from '../screens/play/LobbyScreen';
import { JoinRoomScreen } from '../screens/play/JoinRoomScreen';
import { ImposterGameScreen } from '../screens/play/ImposterGameScreen';
import { ClubDetailScreen } from '../screens/social/ClubDetailScreen';
import { ChatRoomScreen } from '../screens/social/ChatRoomScreen';
import { LeaderboardScreen } from '../screens/social/LeaderboardScreen';
import { SettingsScreen } from '../screens/social/SettingsScreen';

export type RootStackParamList = {
  Onboarding: undefined;
  AuthWelcome: undefined;
  AuthPhone: undefined;
  AuthOTP: { phone: string };
  AuthEmail: undefined;
  AuthAge: undefined;
  AuthUsername: undefined;
  Main: undefined;
  GameDetail: { gameId: string };
  Lobby: { gameId: string };
  JoinRoom: undefined;
  ImposterGame: { gameId?: string; phase?: string };
  ClubDetail: { clubId: string };
  ChatRoom: { roomId: string };
  Leaderboard: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <NavigationContainer
      theme={{
        dark: true,
        colors: {
          primary: Colors.orb,
          background: Colors.bgVoid,
          card: Colors.bgBase,
          text: Colors.fg1,
          border: Colors.borderSubtle,
          notification: Colors.loss,
        },
        fonts: {
          regular: { fontFamily: 'System', fontWeight: '400' },
          medium: { fontFamily: 'System', fontWeight: '500' },
          bold: { fontFamily: 'System', fontWeight: '700' },
          heavy: { fontFamily: 'System', fontWeight: '800' },
        },
      }}>
      <Stack.Navigator
        initialRouteName="Onboarding"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.bgVoid },
          animation: 'slide_from_right',
        }}>
        {/* Onboarding */}
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />

        {/* Auth flow */}
        <Stack.Screen name="AuthWelcome"  component={AuthWelcomeScreen} />
        <Stack.Screen name="AuthPhone"    component={AuthPhoneScreen} />
        <Stack.Screen name="AuthOTP"      component={AuthOTPScreen} />
        <Stack.Screen name="AuthEmail"    component={AuthEmailScreen} />
        <Stack.Screen name="AuthAge"      component={AuthAgeScreen} />
        <Stack.Screen name="AuthUsername" component={AuthUsernameScreen} />

        {/* Main app */}
        <Stack.Screen
          name="Main"
          component={TabNavigator}
          options={{ animation: 'fade' }}
        />

        {/* Game flow */}
        <Stack.Screen name="GameDetail"   component={GameDetailScreen} />
        <Stack.Screen name="Lobby"        component={LobbyScreen} />
        <Stack.Screen name="JoinRoom"     component={JoinRoomScreen} />
        <Stack.Screen
          name="ImposterGame"
          component={ImposterGameScreen}
          options={{ animation: 'fade', gestureEnabled: false }}
        />

        {/* Social screens */}
        <Stack.Screen name="ClubDetail"   component={ClubDetailScreen} />
        <Stack.Screen
          name="ChatRoom"
          component={ChatRoomScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
        <Stack.Screen name="Leaderboard"  component={LeaderboardScreen} />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ animation: 'slide_from_bottom' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
