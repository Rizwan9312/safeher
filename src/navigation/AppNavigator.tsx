import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AppTabParamList, DrawerParamList } from '../types/navigation';

import { HomeScreen } from '../screens/main/HomeScreen';
import { MapScreen } from '../screens/main/MapScreen';
import { JourneyScreen } from '../screens/main/JourneyScreen';
import { CommunityFeedScreen } from '../screens/main/CommunityFeedScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';

import { SupportHubScreen } from '../screens/drawer/SupportHubScreen';
import { EvidenceVaultScreen } from '../screens/drawer/EvidenceVaultScreen';
import { IncidentReportScreen } from '../screens/drawer/IncidentReportScreen';
import { FakeCallScreen } from '../screens/drawer/FakeCallScreen';
import { SafeRouteScreen } from '../screens/drawer/SafeRouteScreen';
import { TrustedCircleScreen } from '../screens/drawer/TrustedCircleScreen';
import { SettingsScreen } from '../screens/drawer/SettingsScreen';
import { PremiumUpgradeScreen } from '../screens/drawer/PremiumUpgradeScreen';

const Tab = createBottomTabNavigator<AppTabParamList>();
const Drawer = createDrawerNavigator<DrawerParamList>();

const TabNavigator = () => {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Journey" component={JourneyScreen} />
      <Tab.Screen name="Community" component={CommunityFeedScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
      <Drawer.Screen name="SupportHub" component={SupportHubScreen} />
      <Drawer.Screen name="EvidenceVault" component={EvidenceVaultScreen} />
      <Drawer.Screen name="IncidentReport" component={IncidentReportScreen} />
      <Drawer.Screen name="FakeCall" component={FakeCallScreen} />
      <Drawer.Screen name="SafeRoute" component={SafeRouteScreen} />
      <Drawer.Screen name="TrustedCircle" component={TrustedCircleScreen} />
      <Drawer.Screen name="Settings" component={SettingsScreen} />
      <Drawer.Screen name="PremiumUpgrade" component={PremiumUpgradeScreen} />
    </Drawer.Navigator>
  );
};
