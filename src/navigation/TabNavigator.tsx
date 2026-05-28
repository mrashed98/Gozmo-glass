import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Icon } from '../components/Icon';
import { Colors, FontSize, FontWeight, Radius } from '../theme';
import { HomeScreen } from '../screens/main/HomeScreen';
import { CatalogScreen } from '../screens/main/CatalogScreen';
import { ClubsScreen } from '../screens/main/ClubsScreen';
import { ChatListScreen } from '../screens/social/ChatListScreen';
import { EventsScreen } from '../screens/main/EventsScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';

export type MainTabParamList = {
  Play: undefined;
  Catalog: undefined;
  Clubs: undefined;
  Chat: undefined;
  Events: undefined;
  Me: undefined;
};

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_ITEMS: {
  name: keyof MainTabParamList;
  icon: string;
  label: string;
}[] = [
  { name: 'Play',    icon: 'home',     label: 'Play' },
  { name: 'Catalog', icon: 'catalog',  label: 'Games' },
  { name: 'Clubs',   icon: 'users',    label: 'Clubs' },
  { name: 'Chat',    icon: 'chat',     label: 'Chat' },
  { name: 'Events',  icon: 'calendar', label: 'Events' },
  { name: 'Me',      icon: 'user',     label: 'Me' },
];

function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.tabBar, { paddingBottom: insets.bottom || 16 }]}>
      {state.routes.map((route, index) => {
        const tab = TAB_ITEMS[index];
        const isFocused = state.index === index;

        return (
          <TouchableOpacity
            key={route.key}
            activeOpacity={0.75}
            onPress={() => navigation.navigate(route.name)}
            style={styles.tabItem}>
            <View style={[styles.tabIconWrap, isFocused && styles.tabIconActive]}>
              <Icon
                name={tab.icon as any}
                size={20}
                color={isFocused ? Colors.orb : Colors.fg3}
              />
            </View>
            <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

export function TabNavigator() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Play"    component={HomeScreen} />
      <Tab.Screen name="Catalog" component={CatalogScreen} />
      <Tab.Screen name="Clubs"   component={ClubsScreen} />
      <Tab.Screen name="Chat"    component={ChatListScreen} />
      <Tab.Screen name="Events"  component={EventsScreen} />
      <Tab.Screen name="Me"      component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    backgroundColor: Colors.bgBase,
    borderTopWidth: 1,
    borderTopColor: Colors.borderSubtle,
    paddingTop: 8,
    paddingHorizontal: 4,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 3,
  },
  tabIconWrap: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: Radius.md,
  },
  tabIconActive: {
    backgroundColor: 'rgba(78,235,200,0.12)',
  },
  tabLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.fg3,
    letterSpacing: 0.1,
  },
  tabLabelActive: {
    color: Colors.orb,
    fontWeight: FontWeight.semibold,
  },
});
