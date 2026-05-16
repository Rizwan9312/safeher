import { IIncidentService } from '../interfaces';
import { IncidentDocument } from '../../types';
import { mockIncidents } from '../../mocks/incidents.mock';

export const MockIncidentService: IIncidentService = {
  async reportIncident(data: Omit<IncidentDocument, 'id' | 'createdAt'>) {
    console.log('Mock reportIncident', data);
    return Promise.resolve({
      id: `inc_${Date.now()}`,
      createdAt: new Date().toISOString(),
      ...data
    } as IncidentDocument);
  },
  async getCommunityIncidents() {
    console.log('Mock getCommunityIncidents');
    return Promise.resolve(mockIncidents);
  }
};
