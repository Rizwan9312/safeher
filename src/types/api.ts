export interface TriggerSOSRequest {
  location: { lat: number; lng: number; accuracy: number };
  triggerMethod: string;
  silentMode: boolean;
}

export interface TriggerSOSResponse {
  eventId: string;
  contactsNotified: number;
  nearestStation: {
    name: string;
    distance: string;
    phone: string;
  };
}

export interface StartJourneyRequest {
  destination: string;
  destinationCoords: { lat: number; lng: number };
  checkInIntervalMinutes: number;
  expectedDurationMinutes: number;
}

export interface StartJourneyResponse {
  journeyId: string;
  shareToken: string;
  checkInScheduledAt: string;
}
