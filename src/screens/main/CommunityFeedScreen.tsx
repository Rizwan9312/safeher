import React, { useState, useEffect } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { IncidentService } from '../../services';
import { IncidentDocument } from '../../types';

export const CommunityFeedScreen = () => {
  const theme = useTheme();
  const [incidents, setIncidents] = useState<IncidentDocument[]>([]);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    IncidentService.getCommunityIncidents().then(setIncidents);
  }, []);

  const FILTERS = ['all', 'harassment', 'unsafe_road', 'stalking', 'safe_spot', 'theft', 'other'];

  const filteredIncidents = filter === 'all' 
    ? incidents 
    : incidents.filter(i => i.type === filter);

  const getIncidentColor = (type: string) => {
    if (type === 'safe_spot') return theme.colors.safe;
    return theme.colors.danger;
  };

  return (
    <SafeAreaWrapper>
      <View style={styles.container}>
        <Text variant="h1" style={{ paddingHorizontal: 24, marginBottom: 16 }}>Community Feed</Text>

        <View style={styles.filtersContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={FILTERS}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.filterChip,
                  { 
                    backgroundColor: filter === item ? theme.colors.primary : theme.colors.surface,
                    borderColor: theme.colors.border
                  }
                ]}
                onPress={() => setFilter(item)}
              >
                <Text 
                  variant="caption" 
                  color={filter === item ? theme.colors.card : theme.colors.textPrimary}
                  style={{ textTransform: 'capitalize' }}
                >
                  {item.replace('_', ' ')}
                </Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={{ paddingHorizontal: 24, gap: 8 }}
          />
        </View>

        <FlatList
          data={filteredIncidents}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 24, gap: 16, paddingBottom: 100 }}
          renderItem={({ item }) => (
            <Card style={{ borderLeftWidth: 4, borderLeftColor: getIncidentColor(item.type) }}>
              <View style={styles.incidentHeader}>
                <Text variant="label" style={{ textTransform: 'capitalize', color: getIncidentColor(item.type) }}>
                  {item.type.replace('_', ' ')}
                </Text>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </View>
              <Text variant="body" style={{ marginVertical: 8 }}>{item.description}</Text>
              <View style={styles.incidentFooter}>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  {item.isAnonymous ? 'Anonymous User' : 'Verified User'}
                </Text>
                <Text variant="caption" color={theme.colors.textSecondary}>
                  {Math.abs(31.5204 - item.location.lat).toFixed(2)}km away
                </Text>
              </View>
            </Card>
          )}
        />
      </View>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
  },
  filtersContainer: {
    height: 40,
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    justifyContent: 'center',
  },
  incidentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  incidentFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
  }
});
