import { UserDocument, TrustedContactDocument, JourneyDocument, IncidentDocument, EvidenceDocument, SOSEventDocument } from '../types';
import { TriggerSOSRequest, TriggerSOSResponse, StartJourneyRequest, StartJourneyResponse } from '../types/api';

export interface IAuthService {
  login(phone: string): Promise<void>;
  verifyOTP(otp: string): Promise<boolean>;
  logout(): Promise<void>;
}

export interface IUserService {
  getProfile(uid: string): Promise<UserDocument>;
  updateProfile(uid: string, data: Partial<UserDocument>): Promise<void>;
  getTrustedContacts(uid: string): Promise<TrustedContactDocument[]>;
  addTrustedContact(uid: string, contact: Omit<TrustedContactDocument, 'id'>): Promise<TrustedContactDocument>;
  removeTrustedContact(uid: string, contactId: string): Promise<void>;
  reorderContacts(uid: string, contactIds: string[]): Promise<void>;
}

export interface ISOSService {
  triggerSOS(request: TriggerSOSRequest): Promise<TriggerSOSResponse>;
  cancelSOS(eventId: string): Promise<void>;
  resolveSOS(eventId: string): Promise<void>;
}

export interface IJourneyService {
  startJourney(request: StartJourneyRequest): Promise<StartJourneyResponse>;
  processCheckIn(journeyId: string, location: { lat: number; lng: number }): Promise<void>;
  completeJourney(journeyId: string): Promise<void>;
  getJourneyHistory(uid: string): Promise<JourneyDocument[]>;
}

export interface IIncidentService {
  reportIncident(data: Omit<IncidentDocument, 'id' | 'createdAt'>): Promise<IncidentDocument>;
  getCommunityIncidents(): Promise<IncidentDocument[]>;
}

export interface IEvidenceService {
  uploadEvidence(userId: string, filePath: string, type: 'audio' | 'video'): Promise<EvidenceDocument>;
  getEvidenceList(userId: string): Promise<EvidenceDocument[]>;
}

export interface ILocationService {
  startLocationSharing(uid: string, durationHours: number): Promise<void>;
  stopLocationSharing(uid: string): Promise<void>;
  updateLocation(uid: string, location: { lat: number; lng: number; accuracy: number }): Promise<void>;
}
