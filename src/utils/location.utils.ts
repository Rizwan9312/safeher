/**
 * Location utility functions for distance calculations and geo operations.
 */

/**
 * Calculate distance between two coordinates using the Haversine formula.
 * Returns distance in kilometers.
 */
export const calculateDistance = (
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number => {
  const R = 6371; // Earth's radius in km
  const dLat = toRadians(lat2 - lat1);
  const dLng = toRadians(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
};

const toRadians = (degrees: number): number => {
  return degrees * (Math.PI / 180);
};

/**
 * Format a distance value into a human-readable string.
 */
export const formatDistance = (km: number): string => {
  if (km < 1) {
    return `${Math.round(km * 1000)}m`;
  }
  return `${km.toFixed(1)} km`;
};

/**
 * Check if a point is within a given radius (in meters) of a center point.
 */
export const isWithinRadius = (
  centerLat: number,
  centerLng: number,
  pointLat: number,
  pointLng: number,
  radiusMeters: number
): boolean => {
  const distanceKm = calculateDistance(centerLat, centerLng, pointLat, pointLng);
  return distanceKm * 1000 <= radiusMeters;
};

/**
 * Estimate travel time in minutes based on distance and average speed.
 */
export const estimateTravelTime = (distanceKm: number, speedKmh: number = 30): number => {
  return Math.ceil((distanceKm / speedKmh) * 60);
};
