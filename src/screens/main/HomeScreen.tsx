import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { AppTabParamList } from '../../types/navigation';
import { Text } from '../../components/ui/Text';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { useSOS } from '../../context/SOSContext';
import { useUser } from '../../context/UserContext';
import { useLocation } from '../../context/LocationContext';
import { SOSButton } from '../../components/sos/SOSButton';
import { Avatar } from '../../components/ui/Avatar';
import { Card } from '../../components/ui/Card';

type HomeScreenNavigationProp = NativeStackNavigationProp<AppTabParamList, 'Home'>;

export const HomeScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { safetyLevel, triggerSOS } = useSOS();
  const { userProfile, trustedContacts } = useUser();
  const { startSharing } = useLocation();

  const getStatusColor = () => {
    switch (safetyLevel) {
      case 'danger': return theme.colors.danger;
      case 'caution': return theme.colors.warning;
      case 'safe':
      default: return theme.colors.safe;
    }
  };

  const getStatusText = () => {
    switch (safetyLevel) {
      case 'danger': return 'SOS ACTIVE';
      case 'caution': return 'CAUTION';
      case 'safe':
      default: return "You're safe";
    }
  };

  const quickActions = [
    { title: 'Start Journey', icon: '🚙', action: () => navigation.navigate('Journey') },
    { title: 'Fake Call', icon: '📞', action: () => {} },
    { title: 'Share Location', icon: '📍', action: () => startSharing(1) },
    { title: 'Report Incident', icon: '⚠️', action: () => {} },
  ];

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.header}>
          <Text variant="h2">Hi, {userProfile?.name?.split(' ')[0] || 'User'}</Text>
          <View style={[styles.statusBanner, { backgroundColor: getStatusColor() }]}>
            <Text variant="body" color={theme.colors.card} style={{ fontWeight: '600' }}>
              {getStatusText()}
            </Text>
          </View>
        </View>

        <View style={styles.sosContainer}>
          <SOSButton onTrigger={() => triggerSOS('button')} size={120} />
          <Text variant="caption" color={theme.colors.textSecondary} style={{ marginTop: 16 }}>
            Hold for 3 seconds to send alert
          </Text>
        </View>

        <View style={styles.section}>
          <Text variant="h3" style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.grid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.gridItem, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}
                onPress={action.action}
              >
                <Text style={{ fontSize: 24, marginBottom: 8 }}>{action.icon}</Text>
                <Text variant="caption" style={{ textAlign: 'center' }}>{action.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text variant="h3" style={styles.sectionTitle}>Trusted Circle</Text>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={trustedContacts}
            keyExtractor={item => item.id}
            renderItem={({ item }) => (
              <View style={styles.contactItem}>
                <Avatar initials={item.name} size={56} isOnline={true} />
                <Text variant="caption" style={{ marginTop: 8 }} numberOfLines={1}>{item.name}</Text>
              </View>
            )}
            contentContainerStyle={{ gap: 16, paddingHorizontal: 4 }}
          />
        </View>

        <View style={styles.section}>
          <Text variant="h3" style={styles.sectionTitle}>Area Safety Score</Text>
          <Card>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={[styles.scoreRing, { borderColor: theme.colors.safe }]}>
                <Text variant="h2" color={theme.colors.safe}>85</Text>
              </View>
              <View style={{ marginLeft: 16, flex: 1 }}>
                <Text variant="body" style={{ fontWeight: '600' }}>Generally Safe</Text>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  Based on recent community reports in your area.
                </Text>
              </View>
            </View>
          </Card>
        </View>

      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
  },
  statusBanner: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  sosContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gridItem: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  contactItem: {
    alignItems: 'center',
    width: 64,
  },
  scoreRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 4,
    alignItems: 'center',
    justifyContent: 'center',
  }
});
