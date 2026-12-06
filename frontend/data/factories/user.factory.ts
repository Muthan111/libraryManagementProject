// data/factories/user.factory.ts
import { randomUUID } from 'crypto';

export interface User {
  id?: string;
  customerCode: string;
  name: string;
  password: string;
  email: string;
  role: 'member' | 'admin';
}
export interface createWebsiteUser {
  fullName: string;
  email: string;
  password: string;
  isAdmin: boolean;
}

export const UserFactory = {
  standard(overrides: Partial<User> = {}): User {
    const suffix = randomUUID().slice(0, 8);
    const letters = Array.from({ length: 4 }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26)),
    ).join('');
    const digits = Array.from({ length: 4 }, () =>
      Math.floor(Math.random() * 10),
    ).join('');

    return {
      customerCode: `CUS-${letters}-${digits}`,
      name: `User ${suffix}`,
      password: 'Test!12345',
      email: `user_${suffix}@example.test`,
      role: 'member',
      ...overrides,
    };
  },
  createWebsiteUser(overrides: Partial<createWebsiteUser> = {}): createWebsiteUser {
    const suffix = randomUUID().slice(0, 8);
    const letters = Array.from({ length: 4 }, () =>
      String.fromCharCode(65 + Math.floor(Math.random() * 26)),
    ).join('');
    const digits = Array.from({ length: 4 }, () =>
      Math.floor(Math.random() * 10),
    ).join('');

    return {
      fullName: `User ${suffix}`,
      password: 'Test!12345',
      email: `user_${suffix}@example.test`,
      isAdmin: true,
      ...overrides,
    };
  }
};