import { IAuthService } from '../interfaces';

export const MockAuthService: IAuthService = {
  async login(phone: string) {
    console.log(`Mock login with ${phone}`);
    return Promise.resolve();
  },
  async verifyOTP(otp: string) {
    console.log(`Mock verify OTP ${otp}`);
    return Promise.resolve(otp === '123456');
  },
  async logout() {
    console.log('Mock logout');
    return Promise.resolve();
  }
};
