import React, { createContext, useContext, useState, ReactNode } from 'react';
import { SOSService } from '../services';

interface SOSContextType {
  isActive: boolean;
  activeEventId: string | null;
  safetyLevel: 'safe' | 'caution' | 'danger';
  triggerSOS: (method: string) => Promise<void>;
  cancelSOS: () => Promise<void>;
  resolveSOSEvent: () => Promise<void>;
}

const SOSContext = createContext<SOSContextType | undefined>(undefined);

export const SOSProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isActive, setIsActive] = useState(false);
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [safetyLevel, setSafetyLevel] = useState<'safe' | 'caution' | 'danger'>('safe');

  const triggerSOS = async (method: string) => {
    setIsActive(true);
    setSafetyLevel('danger');
    const response = await SOSService.triggerSOS({
      location: { lat: 31.5204, lng: 74.3587, accuracy: 10 },
      triggerMethod: method,
      silentMode: false
    });
    setActiveEventId(response.eventId);
  };

  const cancelSOS = async () => {
    if (activeEventId) {
      await SOSService.cancelSOS(activeEventId);
      setActiveEventId(null);
    }
    setIsActive(false);
    setSafetyLevel('safe');
  };

  const resolveSOSEvent = async () => {
    if (activeEventId) {
      await SOSService.resolveSOS(activeEventId);
      setActiveEventId(null);
    }
    setIsActive(false);
    setSafetyLevel('safe');
  };

  return (
    <SOSContext.Provider value={{ isActive, activeEventId, safetyLevel, triggerSOS, cancelSOS, resolveSOSEvent }}>
      {children}
    </SOSContext.Provider>
  );
};

export const useSOS = () => {
  const context = useContext(SOSContext);
  if (!context) throw new Error('useSOS must be used within a SOSProvider');
  return context;
};
