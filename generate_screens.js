const fs = require('fs');
const path = require('path');

const screens = [
  'auth/PhoneInputScreen',
  'auth/OTPVerificationScreen',
  'auth/OnboardingScreen',
  'auth/EmergencyContactSetupScreen',
  'main/HomeScreen',
  'main/MapScreen',
  'main/JourneyScreen',
  'main/CommunityFeedScreen',
  'main/ProfileScreen',
  'main/SOSActiveScreen',
  'drawer/SupportHubScreen',
  'drawer/EvidenceVaultScreen',
  'drawer/IncidentReportScreen',
  'drawer/FakeCallScreen',
  'drawer/SafeRouteScreen',
  'drawer/TrustedCircleScreen',
  'drawer/SettingsScreen',
  'drawer/PremiumUpgradeScreen',
];

const template = (name) => `import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from '../../components/ui/Text';
import { useTheme } from '../../theme/ThemeProvider';

export const ${name} = () => {
  const theme = useTheme();
  return (
    <View style={[styles.container, { backgroundColor: theme.colors.surface }]}>
      <Text variant="h1">${name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
`;

screens.forEach(screen => {
  const fullPath = path.join(__dirname, 'src', 'screens', screen + '.tsx');
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  const componentName = screen.split('/').pop();
  fs.writeFileSync(fullPath, template(componentName));
  console.log('Created ' + fullPath);
});
