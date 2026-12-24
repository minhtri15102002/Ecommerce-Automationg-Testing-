import { UserProfile } from '@models/user-profile';

export type Credentials = Pick<UserProfile, 'email' | 'password'>;
