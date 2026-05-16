import { IJourneyService } from '../interfaces';
import { StartJourneyRequest, StartJourneyResponse } from '../../types/api';
import { mockJourneys } from '../../mocks/journeys.mock';

export const MockJourneyService: IJourneyService = {
  async startJourney(request: StartJourneyRequest) {
    console.log('Mock startJourney', request);
    return Promise.resolve({
      journeyId: `journey_${Date.now()}`,
      shareToken: `token_${Date.now()}`,
      checkInScheduledAt: new Date(Date.now() + request.checkInIntervalMinutes * 60000).toISOString()
    });
  },
  async processCheckIn(journeyId: string, location: { lat: number; lng: number }) {
    console.log('Mock processCheckIn', journeyId, location);
    return Promise.resolve();
  },
  async completeJourney(journeyId: string) {
    console.log('Mock completeJourney', journeyId);
    return Promise.resolve();
  },
  async getJourneyHistory(uid: string) {
    console.log('Mock getJourneyHistory', uid);
    return Promise.resolve(mockJourneys);
  }
};
