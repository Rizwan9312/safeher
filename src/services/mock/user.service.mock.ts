import { IUserService } from '../interfaces';
import { UserDocument, TrustedContactDocument } from '../../types';
import { mockUser, mockContacts } from '../../mocks/user.mock';

export const MockUserService: IUserService = {
  async getProfile(uid: string) {
    console.log(`Mock getProfile for ${uid}`);
    return Promise.resolve(mockUser);
  },
  async updateProfile(uid: string, data: Partial<UserDocument>) {
    console.log(`Mock updateProfile for ${uid}`, data);
    return Promise.resolve();
  },
  async getTrustedContacts(uid: string) {
    console.log(`Mock getTrustedContacts for ${uid}`);
    return Promise.resolve(mockContacts);
  },
  async addTrustedContact(uid: string, contact: Omit<TrustedContactDocument, 'id'>) {
    console.log(`Mock addTrustedContact for ${uid}`, contact);
    return Promise.resolve({ id: `contact_${Date.now()}`, ...contact });
  },
  async removeTrustedContact(uid: string, contactId: string) {
    console.log(`Mock removeTrustedContact for ${uid}`, contactId);
    return Promise.resolve();
  },
  async reorderContacts(uid: string, contactIds: string[]) {
    console.log(`Mock reorderContacts for ${uid}`, contactIds);
    return Promise.resolve();
  }
};
