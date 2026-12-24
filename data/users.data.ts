import { randomUUID } from 'node:crypto';
import { UserProfile } from '@models/user-profile';

/** Builds a unique user so parallel tests never share an account. */
export function buildUser(): UserProfile {
  return {
    firstName: 'Test',
    lastName: 'User',
    email: `qa.${randomUUID()}@example.com`,
    password: 'Test@12345',
  };
}
