export interface UserDocument {
  uid: string;
  phone: string;
  name: string;
  bloodGroup?: string;
  medicalNotes?: string;
  avatarUrl?: string;
  premiumStatus: 'free' | 'premium';
  createdAt: string;
}

export interface TrustedContactDocument {
  id: string;
  name: string;
  phone: string;
  priority: number;
}

export interface JourneyDocument {
  id: string;
  userId: string;
  destination: string;
  destinationCoords: { lat: number; lng: number };
  status: 'active' | 'completed' | 'cancelled';
  expectedDurationMinutes: number;
  checkInIntervalMinutes: number;
  startedAt: string;
  completedAt?: string;
}

export interface IncidentDocument {
  id: string;
  type: string;
  description: string;
  location: { lat: number; lng: number };
  isAnonymous: boolean;
  reporterId?: string;
  createdAt: string;
  mediaUrl?: string;
}

export interface EvidenceDocument {
  id: string;
  userId: string;
  type: 'audio' | 'video';
  durationSeconds: number;
  fileSize: number;
  storagePath: string;
  createdAt: string;
}

export interface SOSEventDocument {
  id: string;
  userId: string;
  status: 'active' | 'resolved';
  triggerMethod: string;
  location: { lat: number; lng: number };
  startedAt: string;
  resolvedAt?: string;
}

export interface LiveLocationNode {
  lat: number;
  lng: number;
  accuracy: number;
  timestamp: number;
  isSharing: boolean;
  sharingUntil?: number;
}
