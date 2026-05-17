import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from '../ui/Text';
import { Card } from '../ui/Card';
import { useTheme } from '../../theme/ThemeProvider';
import { JourneyDocument } from '../../types';
import { formatDateTime } from '../../utils/format.utils';

interface JourneyCardProps {
  journey: JourneyDocument;
  onPress?: () => void;
}

export const JourneyCard: React.FC<JourneyCardProps> = ({ journey, onPress }) => {
  const theme = useTheme();

  const getStatusColor = () => {
    switch (journey.status) {
      case 'active': return theme.colors.warning;
      case 'completed': return theme.colors.safe;
      case 'cancelled': return theme.colors.textSecondary;
      default: return theme.colors.textSecondary;
    }
  };

  const getStatusLabel = () => {
    switch (journey.status) {
      case 'active': return 'In Progress';
      case 'completed': return 'Arrived Safe';
      case 'cancelled': return 'Cancelled';
      default: return journey.status;
    }
  };

  const getStatusIcon = () => {
    switch (journey.status) {
      case 'active': return '🚙';
      case 'completed': return '✅';
      case 'cancelled': return '❌';
      default: return '📍';
    }
  };

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={onPress ? 0.7 : 1} disabled={!onPress}>
      <Card style={styles.card}>
        <View style={styles.row}>
          <Text style={{ fontSize: 24 }}>{getStatusIcon()}</Text>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text variant="body" style={{ fontWeight: '600' }}>{journey.destination}</Text>
            <Text variant="caption" color={theme.colors.textSecondary}>
              {formatDateTime(journey.startedAt)}
            </Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor()}20` }]}>
            <Text variant="caption" color={getStatusColor()} style={{ fontWeight: '600', fontSize: 10 }}>
              {getStatusLabel()}
            </Text>
          </View>
        </View>
        <View style={styles.details}>
          <View style={styles.detailItem}>
            <Text variant="caption" color={theme.colors.textSecondary}>Duration</Text>
            <Text variant="caption" style={{ fontWeight: '600' }}>
              {journey.expectedDurationMinutes} min
            </Text>
          </View>
          <View style={styles.detailItem}>
            <Text variant="caption" color={theme.colors.textSecondary}>Check-in</Text>
            <Text variant="caption" style={{ fontWeight: '600' }}>
              Every {journey.checkInIntervalMinutes} min
            </Text>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  details: {
    flexDirection: 'row',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.08)',
    gap: 24,
  },
  detailItem: {
    gap: 2,
  },
});
