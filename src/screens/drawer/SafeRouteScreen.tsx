import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text } from '../../components/ui/Text';
import { Card } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useTheme } from '../../theme/ThemeProvider';
import { mockRoutes, mockSafeSpots, lahoreLocations } from '../../mocks/routes.mock';

export const SafeRouteScreen = () => {
  const theme = useTheme();
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [showRoutes, setShowRoutes] = useState(false);
  const [showHeatmap, setShowHeatmap] = useState(false);

  const handleSearch = () => {
    if (origin && destination) {
      setShowRoutes(true);
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return theme.colors.safe;
    if (score >= 60) return theme.colors.warning;
    return theme.colors.danger;
  };

  const getSpotIcon = (type: string) => {
    switch (type) {
      case 'police': return '🚔';
      case 'hospital': return '🏥';
      case 'shelter': return '🏠';
      case 'public': return '🏬';
      default: return '📍';
    }
  };

  return (
    <SafeAreaWrapper>
      <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 100 }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>Safe Route Planner</Text>
        <Text variant="body" color={theme.colors.textSecondary} style={{ marginBottom: 24 }}>
          Find the safest path to your destination based on community data.
        </Text>

        {/* Origin & Destination */}
        <Card style={{ marginBottom: 16 }}>
          <Input
            label="From"
            value={origin}
            onChangeText={setOrigin}
            placeholder="Current location or enter address"
            style={{ marginBottom: 12 }}
          />
          <Input
            label="To"
            value={destination}
            onChangeText={setDestination}
            placeholder="Where are you going?"
          />

          {/* Quick suggestions */}
          {!showRoutes && (
            <View style={styles.suggestionsContainer}>
              <Text variant="caption" color={theme.colors.textSecondary} style={{ marginBottom: 8, marginTop: 12 }}>
                Popular destinations
              </Text>
              <View style={styles.chipRow}>
                {lahoreLocations.slice(0, 4).map((loc, i) => (
                  <TouchableOpacity
                    key={i}
                    style={[styles.locationChip, { borderColor: theme.colors.border }]}
                    onPress={() => setDestination(loc)}
                  >
                    <Text variant="caption" color={theme.colors.textSecondary}>{loc.split(',')[0]}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )}
        </Card>

        {!showRoutes && (
          <TouchableOpacity
            style={[styles.searchButton, {
              backgroundColor: (origin && destination) ? theme.colors.primary : theme.colors.border,
            }]}
            onPress={handleSearch}
            disabled={!origin || !destination}
          >
            <Text variant="body" color={theme.colors.card} style={{ fontWeight: '700' }}>
              🔍 Find Safest Routes
            </Text>
          </TouchableOpacity>
        )}

        {/* Route Results */}
        {showRoutes && (
          <>
            <View style={styles.routeHeader}>
              <Text variant="h3">Routes Found</Text>
              <TouchableOpacity onPress={() => setShowRoutes(false)}>
                <Text variant="caption" color={theme.colors.primary}>Change</Text>
              </TouchableOpacity>
            </View>

            {mockRoutes.map((route, index) => (
              <Card key={route.id} style={[styles.routeCard, index === 0 ? { borderColor: theme.colors.safe, borderWidth: 1 } : {}]}>
                {index === 0 && (
                  <View style={[styles.recommendedBadge, { backgroundColor: theme.colors.safe }]}>
                    <Text variant="caption" color={theme.colors.card} style={{ fontWeight: '700' }}>
                      ✓ RECOMMENDED
                    </Text>
                  </View>
                )}
                <View style={styles.routeRow}>
                  <View style={{ flex: 1 }}>
                    <Text variant="h3">{route.name}</Text>
                    <View style={styles.routeMeta}>
                      <Text variant="caption" color={theme.colors.textSecondary}>{route.distanceKm} km</Text>
                      <Text variant="caption" color={theme.colors.textSecondary}> · </Text>
                      <Text variant="caption" color={theme.colors.textSecondary}>{route.estimatedMinutes} min</Text>
                    </View>
                  </View>
                  <View style={[styles.scoreCircle, { borderColor: getScoreColor(route.safetyScore) }]}>
                    <Text variant="h3" color={getScoreColor(route.safetyScore)}>{route.safetyScore}</Text>
                    <Text variant="caption" color={theme.colors.textSecondary} style={{ fontSize: 8 }}>/100</Text>
                  </View>
                </View>
                <View style={styles.highlights}>
                  {route.highlights.map((h, i) => (
                    <View key={i} style={styles.highlightRow}>
                      <Text variant="caption" color={theme.colors.textSecondary}>• {h}</Text>
                    </View>
                  ))}
                </View>
              </Card>
            ))}

            {/* Crime Heatmap Toggle (Premium) */}
            <TouchableOpacity
              style={[styles.heatmapToggle, { borderColor: theme.colors.border }]}
              onPress={() => setShowHeatmap(!showHeatmap)}
            >
              <View style={styles.heatmapRow}>
                <Text style={{ fontSize: 20 }}>🗺️</Text>
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text variant="body" style={{ fontWeight: '600' }}>Crime Heatmap</Text>
                  <Text variant="caption" color={theme.colors.textSecondary}>View incident density on map</Text>
                </View>
                <View style={[styles.premiumBadge, { backgroundColor: theme.colors.primary }]}>
                  <Text variant="caption" color={theme.colors.card} style={{ fontWeight: '600', fontSize: 9 }}>
                    PREMIUM
                  </Text>
                </View>
              </View>
            </TouchableOpacity>

            {/* Safe Spots */}
            <Text variant="h3" style={{ marginTop: 24, marginBottom: 12 }}>Nearby Safe Spots</Text>
            {mockSafeSpots.map(spot => (
              <Card key={spot.id} style={styles.spotCard}>
                <View style={styles.spotRow}>
                  <Text style={{ fontSize: 24 }}>{getSpotIcon(spot.type)}</Text>
                  <View style={{ marginLeft: 12, flex: 1 }}>
                    <Text variant="body" style={{ fontWeight: '600' }}>{spot.name}</Text>
                    <Text variant="caption" color={theme.colors.textSecondary}>{spot.address}</Text>
                  </View>
                  <Text variant="caption" color={theme.colors.primary} style={{ fontWeight: '600' }}>
                    {spot.distanceKm} km
                  </Text>
                </View>
              </Card>
            ))}
          </>
        )}
      </ScrollView>
    </SafeAreaWrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  suggestionsContainer: {},
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  locationChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
  },
  searchButton: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 16,
  },
  routeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  routeCard: {
    marginBottom: 12,
  },
  recommendedBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginBottom: 8,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeMeta: {
    flexDirection: 'row',
    marginTop: 4,
  },
  scoreCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlights: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.1)',
  },
  highlightRow: {
    marginBottom: 2,
  },
  heatmapToggle: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  heatmapRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  premiumBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  spotCard: {
    marginBottom: 8,
  },
  spotRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
