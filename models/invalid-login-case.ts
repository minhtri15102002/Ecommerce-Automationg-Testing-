import { Credentials } from '@models/credentials';
import { UserProfile } from '@models/user-profile';

export interface InvalidLoginCase {
  /** Test case ID, e.g. LG-04. */
  id: string;
  /** Tag of the matching case in the CSV test case list, if there is one. */
  csvId?: string;
  title: string;
  /** Derives the credentials from the account registered for the current worker. */
  credentials: (user: UserProfile) => Credentials;
}
