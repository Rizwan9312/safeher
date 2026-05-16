import React, { createContext, useContext, useState, ReactNode } from 'react';
import { LocationService } from '../services';
import { useAuth } from './AuthContext';

interface LocationContextType {
  currentLocation: { lat: number; lng: number } | null;
  isSharing: boolean;
  sharingUntil: number | null;
  startSharing: (hours: number) => Promise<void>;
  stopSharing: () => Promise<void>;
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export const LocationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number } | null>({ lat: 31.5204, lng: 74.3587 });
  const [isSharing, setIsSharing] = useState(false);
  const [sharingUntil, setSharingUntil] = useState<number | null>(null);

  const startSharing = async (hours: number) => {
    if (!user) return;
    await LocationService.startLocationSharing(user.uid, hours);
    setIsSharing(true);
    setSharingUntil(Date.now() + hours * 3600000);
  };

  const stopSharing = async () => {
    if (!user) return;
    await LocationService.stopLocationSharing(user.uid);
    setIsSharing(false);
    setSharingUntil(null);
  };

  return (
    <LocationContext.Provider value={{ currentLocation, isSharing, sharingUntil, startSharing, stopSharing }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const context = useContext(LocationContext);
  if (!context) throw new Error('useLocation must be used within a LocationProvider');
  return context;
};
