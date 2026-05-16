import { IEvidenceService } from '../interfaces';
import { EvidenceDocument } from '../../types';

export const MockEvidenceService: IEvidenceService = {
  async uploadEvidence(userId: string, filePath: string, type: 'audio' | 'video') {
    console.log('Mock uploadEvidence', userId, filePath, type);
    return Promise.resolve({
      id: `ev_${Date.now()}`,
      userId,
      type,
      durationSeconds: 15,
      fileSize: 2048000,
      storagePath: `/mock/${type}_${Date.now()}.mp4`,
      createdAt: new Date().toISOString()
    });
  },
  async getEvidenceList(userId: string) {
    console.log('Mock getEvidenceList', userId);
    return Promise.resolve([
      {
        id: 'ev_1',
        userId,
        type: 'audio',
        durationSeconds: 45,
        fileSize: 1024000,
        storagePath: '/mock/audio_1.m4a',
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'ev_2',
        userId,
        type: 'video',
        durationSeconds: 12,
        fileSize: 5048000,
        storagePath: '/mock/video_1.mp4',
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString()
      }
    ]);
  }
};
