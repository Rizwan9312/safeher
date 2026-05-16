import { ISOSService } from '../interfaces';
import { TriggerSOSRequest, TriggerSOSResponse } from '../../types/api';

export const MockSOSService: ISOSService = {
  async triggerSOS(request: TriggerSOSRequest) {
    console.log('Mock triggerSOS', request);
    return Promise.resolve({
      eventId: `sos_${Date.now()}`,
      contactsNotified: 3,
      nearestStation: {
        name: 'Gulberg Police Station',
        distance: '1.2 km',
        phone: '15'
      }
    });
  },
  async cancelSOS(eventId: string) {
    console.log('Mock cancelSOS', eventId);
    return Promise.resolve();
  },
  async resolveSOS(eventId: string) {
    console.log('Mock resolveSOS', eventId);
    return Promise.resolve();
  }
};
