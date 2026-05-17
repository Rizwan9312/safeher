import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, Switch, Alert, ActivityIndicator } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useLocation } from '../../context/LocationContext';

const INCIDENT_TYPES = [
  { key: 'harassment', label: 'Harassment', icon: '😤' },
  { key: 'stalking', label: 'Stalking', icon: '👁️' },
  { key: 'assault', label: 'Assault', icon: '⚠️' },
  { key: 'theft', label: 'Theft', icon: '💰' },
  { key: 'unsafe_road', label: 'Unsafe Road', icon: '🚧' },
  { key: 'safe_spot', label: 'Safe Spot', icon: '✅' },
  { key: 'other', label: 'Other', icon: '📝' },
];

type ScreenState = 'form' | 'loading' | 'success';

export const IncidentReportScreen = () => {
  const theme = useTheme();
  const { currentLocation } = useLocation();

  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [screenState, setScreenState] = useState<ScreenState>('form');

  const locationText = currentLocation
    ? `Near ${currentLocation.lat.toFixed(4)}, ${currentLocation.lng.toFixed(4)}`
    : 'Detecting location...';

  const handleSubmit = () => {
    if (!selectedType || !description.trim()) {
      Alert.alert('Incomplete Report', 'Please select an incident type and add a description.');
      return;
    }

    setScreenState('loading');

    // Simulate API call
    setTimeout(() => {
      setScreenState('success');
    }, 2000);
  };

  const handleNewReport = () => {
    setSelectedType(null);
    setDescription('');
    setIsAnonymous(false);
    setScreenState('form');
  };

  // Success Screen
  if (screenState === 'success') {
    return (
      <SafeAreaWrapper>
        <View style={styles.successContainer}>
          <Text style={{ fontSize: 64, marginBottom: 24 }}>✅</Text>
          <Text variant="h1" style={{ textAlign: 'center', marginBottom: 8 }}>Report Submitted</Text>
          <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center', marginBottom: 8 }}>
            Thank you for helping keep your community safe.
          </Text>
          <Card style={{ marginVertical: 24, alignSelf: 'stretch', marginHorizontal: 32 }}>
            <Text variant="h2" color={theme.colors.primary} style={{ textAlign: 'center' }}>847</Text>
            <Text variant="body" color={theme.colors.textSecondary} style={{ textAlign: 'center' }}>
              women in your area will be notified
            </Text>
          </Card>
          <Button
            title="Submit Another Report"
            variant="secondary"
            onPress={handleNewReport}
            style={{ marginHorizontal: 32, alignSelf: 'stretch' }}
          />
        </View>
      </SafeAreaWrapper>
    );
  }

  // Loading Screen
  if (screenState === 'loading') {
    return (
      <SafeAreaWrapper>
        <View style={styles.successContainer}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
          <Text variant="h3" style={{ marginTop: 24 }}>Submitting your report...</Text>
          <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 8 }}>
            Encrypting and sharing with the community
          </Text>
        </View>
      </SafeAreaWrapper>
    );
  }

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>Report Incident</Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
          Help keep your community safe by reporting incidents in your area.
        </Text>

        {/* Incident Type Selection */}
        <Text variant="h3" style={{ marginBottom: 12 }}>What happened?</Text>
        <View style={styles.chipGrid}>
          {INCIDENT_TYPES.map(type => (
            <TouchableOpacity
              key={type.key}
              style={[
                styles.chip,
                {
                  backgroundColor: selectedType === type.key ? theme.colors.primary : theme.colors.surface,
                  borderColor: selectedType === type.key ? theme.colors.primary : theme.colors.border,
                },
              ]}
              onPress={() => setSelectedType(type.key)}
              activeOpacity={0.7}
            >
              <Text style={{ fontSize: 16 }}>{type.icon}</Text>
              <Text
                variant="caption"
                color={selectedType === type.key ? theme.colors.card : theme.colors.textPrimary}
                style={{ marginLeft: 4 }}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Description */}
        <Input
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="Describe what happened (max 1,000 characters)"
          multiline
          numberOfLines={4}
          style={{ marginBottom: 16, marginTop: 24 }}
        />
        <Text variant="caption" color={theme.colors.textSecondary} style={{ textAlign: 'right', marginBottom: 16 }}>
          {description.length}/1000
        </Text>

        {/* Location */}
        <Card style={styles.locationCard}>
          <View style={styles.locationRow}>
            <Text style={{ fontSize: 20 }}>📍</Text>
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text variant="body" style={{ fontWeight: '600' }}>Location</Text>
              <Text variant="caption" color={theme.colors.textSecondary}>{locationText}</Text>
            </View>
          </View>
        </Card>

        {/* Anonymous Toggle */}
        <Card style={styles.toggleCard}>
          <View style={styles.toggleRow}>
            <View style={{ flex: 1 }}>
              <Text variant="body" style={{ fontWeight: '600' }}>Report Anonymously</Text>
              <Text variant="caption" color={theme.colors.textSecondary}>
                Your identity will be hidden from the community
              </Text>
            </View>
            <Switch
              value={isAnonymous}
              onValueChange={setIsAnonymous}
              trackColor={{ false: '#767577', true: theme.colors.primary }}
              thumbColor="#f4f3f4"
            />
          </View>
        </Card>

        {/* Photo Attach */}
        <TouchableOpacity style={[styles.attachButton, { borderColor: theme.colors.border }]} activeOpacity={0.7}>
          <Text style={{ fontSize: 24 }}>📷</Text>
          <Text variant="body" color={theme.colors.textSecondary} style={{ marginLeft: 8 }}>
            Attach Photo (Optional)
          </Text>
        </TouchableOpacity>

        {/* Submit */}
        <Button
          title="Submit Report"
          onPress={handleSubmit}
          disabled={!selectedType || !description.trim()}
          style={{ marginTop: 24 }}
        />
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  chipGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
  },
  locationCard: {
    marginBottom: 16,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleCard: {
    marginBottom: 16,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  attachButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
});
