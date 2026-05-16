import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import MapView, { Marker, Circle } from 'react-native-maps';
import * as Location from 'expo-location';
import { useTheme } from '../../theme/ThemeProvider';
import { Text } from '../../components/ui/Text';
import { SafeAreaWrapper } from '../../components/ui/SafeAreaWrapper';
import { useLocation } from '../../context/LocationContext';

const DANGER_ZONES = [
  { id: '1', lat: 31.5204, lng: 74.3587, radius: 500 },
  { id: '2', lat: 31.5100, lng: 74.3400, radius: 800 },
];

const SAFE_SPOTS = [
  { id: '1', title: 'Gulberg Police Station', type: 'police', lat: 31.5250, lng: 74.3550 },
  { id: '2', title: 'Services Hospital', type: 'hospital', lat: 31.5300, lng: 74.3450 },
];

export const MapScreen = () => {
  const theme = useTheme();
  const { currentLocation } = useLocation();
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showSafeSpots, setShowSafeSpots] = useState(true);
  const [region, setRegion] = useState({
    latitude: 31.5204,
    longitude: 74.3587,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  });

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        return;
      }
      let location = await Location.getCurrentPositionAsync({});
      setRegion({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        latitudeDelta: 0.0422,
        longitudeDelta: 0.0221,
      });
    })();
  }, []);

  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        region={region}
        showsUserLocation
        showsMyLocationButton
      >
        {showHeatmap && DANGER_ZONES.map(zone => (
          <Circle
            key={`danger_${zone.id}`}
            center={{ latitude: zone.lat, longitude: zone.lng }}
            radius={zone.radius}
            fillColor="rgba(255, 0, 0, 0.2)"
            strokeColor="rgba(255, 0, 0, 0.5)"
          />
        ))}

        {showSafeSpots && SAFE_SPOTS.map(spot => (
          <Marker
            key={`safe_${spot.id}`}
            coordinate={{ latitude: spot.lat, longitude: spot.lng }}
            title={spot.title}
            description={spot.type}
            pinColor={theme.colors.safe}
          />
        ))}
      </MapView>

      <SafeAreaWrapper style={styles.overlay}>
        <View style={styles.filters}>
          <TouchableOpacity 
            style={[styles.filterChip, { backgroundColor: showHeatmap ? theme.colors.danger : theme.colors.surface }]}
            onPress={() => setShowHeatmap(!showHeatmap)}
          >
            <Text variant="caption" color={showHeatmap ? theme.colors.card : theme.colors.textPrimary}>Danger Zones</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.filterChip, { backgroundColor: showSafeSpots ? theme.colors.safe : theme.colors.surface }]}
            onPress={() => setShowSafeSpots(!showSafeSpots)}
          >
            <Text variant="caption" color={showSafeSpots ? theme.colors.card : theme.colors.textPrimary}>Safe Spots</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaWrapper>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    backgroundColor: 'transparent',
  },
  filters: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  }
});
