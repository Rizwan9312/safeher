import React, { useState } from 'react';
import { View, StyleSheet, Switch, ScrollView } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';

export const SettingsScreen = () => {
  const theme = useTheme();
  const [isLocationSharing, setIsLocationSharing] = useState(true);
  const [isSafeZoneAlerts, setIsSafeZoneAlerts] = useState(true);
  const [isAnonymityOn, setIsAnonymityOn] = useState(false);

  const SettingRow = ({ label, value, onToggle }: { label: string, value: boolean, onToggle: (v: boolean) => void }) => (
    <View style={styles.settingRow}>
      <Text variant="body">{label}</Text>
      <Switch
        trackColor={{ false: '#767577', true: theme.colors.primary }}
        thumbColor={value ? '#f4f3f4' : '#f4f3f4'}
        onValueChange={onToggle}
        value={value}
      />
    </View>
  );

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container}>
        <Text variant="h1" style={{ marginBottom: 24 }}>Settings</Text>

        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Privacy</Text>
          <SettingRow 
            label="Live Location Sharing" 
            value={isLocationSharing} 
            onToggle={setIsLocationSharing} 
          />
          <SettingRow 
            label="Incognito Mode (Anonymous Reports)" 
            value={isAnonymityOn} 
            onToggle={setIsAnonymityOn} 
          />
        </Card>

        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>Notifications</Text>
          <SettingRow 
            label="Safe Zone Alerts" 
            value={isSafeZoneAlerts} 
            onToggle={setIsSafeZoneAlerts} 
          />
        </Card>

        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>App Information</Text>
          <View style={styles.infoRow}>
            <Text variant="body">Version</Text>
            <Text variant="body" color={theme.colors.textSecondary}>1.0.0 (Phase 1)</Text>
          </View>
          <View style={styles.infoRow}>
            <Text variant="body">Build</Text>
            <Text variant="body" color={theme.colors.textSecondary}>Mock Implementation</Text>
          </View>
        </Card>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.1)',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
  }
});
