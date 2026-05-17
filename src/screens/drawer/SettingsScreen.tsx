import React, { useState } from 'react';
import { View, StyleSheet, Switch, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useAuth } from '../../context/AuthContext';

export const SettingsScreen = () => {
  const theme = useTheme();
  const { logout } = useAuth();

  const [isLocationSharing, setIsLocationSharing] = useState(true);
  const [isSafeZoneAlerts, setIsSafeZoneAlerts] = useState(true);
  const [isAnonymityOn, setIsAnonymityOn] = useState(false);
  const [isStealthMode, setIsStealthMode] = useState(false);
  const [isCheckInReminders, setIsCheckInReminders] = useState(true);
  const [isSOSSound, setIsSOSSound] = useState(true);
  const [language, setLanguage] = useState<'en' | 'ur'>('en');

  const SettingRow = ({ label, description, value, onToggle }: { label: string; description?: string; value: boolean; onToggle: (v: boolean) => void }) => (
    <View style={styles.settingRow}>
      <View style={{ flex: 1, marginRight: 12 }}>
        <Text variant="body">{label}</Text>
        {description && (
          <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 2 }}>
            {description}
          </Text>
        )}
      </View>
      <Switch
        trackColor={{ false: '#767577', true: theme.colors.primary }}
        thumbColor={value ? '#f4f3f4' : '#f4f3f4'}
        onValueChange={onToggle}
        value={value}
      />
    </View>
  );

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to log out of SafeHer?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => logout() },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This will permanently delete your account and all associated data. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            Alert.alert(
              'Final Confirmation',
              'Are you ABSOLUTELY sure? All your evidence, contacts, and journey history will be permanently deleted.',
              [
                { text: 'Keep Account', style: 'cancel' },
                { text: 'Delete Forever', style: 'destructive', onPress: () => logout() },
              ]
            );
          },
        },
      ]
    );
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 24 }}>Settings</Text>

        {/* Safety Settings */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>🛡️ Safety</Text>
          <SettingRow
            label="SOS Sound Alert"
            description="Play loud alarm sound when SOS is triggered"
            value={isSOSSound}
            onToggle={setIsSOSSound}
          />
          <SettingRow
            label="Check-in Reminders"
            description="Remind me to check in during active journeys"
            value={isCheckInReminders}
            onToggle={setIsCheckInReminders}
          />
        </Card>

        {/* Privacy Settings */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>🔒 Privacy</Text>
          <SettingRow
            label="Live Location Sharing"
            description="Allow trusted contacts to see your location"
            value={isLocationSharing}
            onToggle={setIsLocationSharing}
          />
          <SettingRow
            label="Incognito Mode"
            description="Default to anonymous when reporting incidents"
            value={isAnonymityOn}
            onToggle={setIsAnonymityOn}
          />
          <SettingRow
            label="Stealth Mode"
            description="Disguise SafeHer as a Calculator app"
            value={isStealthMode}
            onToggle={setIsStealthMode}
          />
        </Card>

        {/* Notification Settings */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>🔔 Notifications</Text>
          <SettingRow
            label="Safe Zone Alerts"
            description="Notify when entering or leaving safe zones"
            value={isSafeZoneAlerts}
            onToggle={setIsSafeZoneAlerts}
          />
        </Card>

        {/* Language */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>🌐 Language</Text>
          <View style={styles.languageRow}>
            <TouchableOpacity
              style={[
                styles.languageOption,
                {
                  backgroundColor: language === 'en' ? theme.colors.primary : theme.colors.surface,
                  borderColor: language === 'en' ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => setLanguage('en')}
            >
              <Text
                variant="body"
                color={language === 'en' ? theme.colors.card : theme.colors.textPrimary}
                style={{ fontWeight: '600' }}
              >
                English
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.languageOption,
                {
                  backgroundColor: language === 'ur' ? theme.colors.primary : theme.colors.surface,
                  borderColor: language === 'ur' ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => setLanguage('ur')}
            >
              <Text
                variant="body"
                color={language === 'ur' ? theme.colors.card : theme.colors.textPrimary}
                style={{ fontWeight: '600' }}
              >
                اردو
              </Text>
            </TouchableOpacity>
          </View>
        </Card>

        {/* Data & Privacy */}
        <Card style={{ marginBottom: 16 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>📄 Data & Privacy</Text>
          <TouchableOpacity style={styles.linkRow}>
            <Text variant="body">Privacy Policy</Text>
            <Text variant="body" color={theme.colors.textSecondary}>→</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkRow}>
            <Text variant="body">Terms of Service</Text>
            <Text variant="body" color={theme.colors.textSecondary}>→</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.linkRow}>
            <Text variant="body">Export My Data</Text>
            <Text variant="body" color={theme.colors.textSecondary}>→</Text>
          </TouchableOpacity>
        </Card>

        {/* App Information */}
        <Card style={{ marginBottom: 24 }}>
          <Text variant="h3" style={{ marginBottom: 16 }}>ℹ️ App Information</Text>
          <View style={styles.infoRow}>
            <Text variant="body">Version</Text>
            <Text variant="body" color={theme.colors.textSecondary}>1.0.0</Text>
          </View>
          <View style={styles.infoRow}>
            <Text variant="body">SDK</Text>
            <Text variant="body" color={theme.colors.textSecondary}>Expo 54</Text>
          </View>
        </Card>

        {/* Logout */}
        <Button
          title="Logout"
          variant="ghost"
          onPress={handleLogout}
          style={{ marginBottom: 12, borderColor: theme.colors.danger }}
          textStyle={{ color: theme.colors.danger }}
        />

        {/* Delete Account */}
        <TouchableOpacity onPress={handleDeleteAccount} style={{ paddingVertical: 16, alignItems: 'center' }}>
          <Text variant="caption" color={theme.colors.danger}>Delete My Account</Text>
        </TouchableOpacity>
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
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  languageRow: {
    flexDirection: 'row',
    gap: 12,
  },
  languageOption: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
});
