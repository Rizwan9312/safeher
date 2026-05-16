import { ILocationService } from '../interfaces';

export const MockLocationService: ILocationService = {
  async startLocationSharing(uid: string, durationHours: number) {
    console.log('Mock startLocationSharing', uid, durationHours);
    return Promise.resolve();
  },
  async stopLocationSharing(uid: string) {
    console.log('Mock stopLocationSharing', uid);
    return Promise.resolve();
  },
  async updateLocation(uid: string, location: { lat: number; lng: number; accuracy: number }) {
    console.log('Mock updateLocation', uid, location);
    return Promise.resolve();
  }
};
