import { buildUser } from '@data/users.data';
import { Credentials } from '@models/credentials';
import { InvalidLoginCase } from '@models/invalid-login-case';
import { Routes } from '@utilities/constants';

export const WRONG_PASSWORD = 'Wrong@12345';

export const INVALID_LOGIN_CASES: InvalidLoginCase[] = [
  {
    id: 'LG-04',
    csvId: '@TC_LOGIN_003',
    title: 'wrong password',
    credentials: ({ email }) => ({ email, password: WRONG_PASSWORD }),
  },
  {
    id: 'LG-05',
    title: 'password in the wrong letter case',
    credentials: ({ email, password }) => ({ email, password: password.toUpperCase() }),
  },
  {
    id: 'LG-06',
    csvId: '@TC_LOGIN_004',
    title: 'unregistered email',
    credentials: ({ password }) => ({ email: buildUser().email, password }),
  },
  {
    id: 'LG-07',
    title: 'empty email',
    credentials: ({ password }) => ({ email: '', password }),
  },
  {
    id: 'LG-08',
    title: 'empty password',
    credentials: ({ email }) => ({ email, password: '' }),
  },
  {
    id: 'LG-09',
    csvId: '@TC_LOGIN_005',
    title: 'empty email and password',
    credentials: () => ({ email: '', password: '' }),
  },
];

export const LOGIN_ATTEMPT_LIMIT = 5;

export const SQL_INJECTION_CREDENTIALS: Credentials = {
  email: "' OR '1'='1",
  password: "' OR '1'='1",
};

export const LOGIN_REQUIRED_ROUTES = [
  Routes.WISHLIST,
  Routes.ORDERS,
  Routes.RETURNS,
  Routes.NEWSLETTER,
];
