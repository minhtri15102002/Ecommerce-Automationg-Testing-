import {
  INVALID_LOGIN_CASES,
  LOGIN_ATTEMPT_LIMIT,
  LOGIN_REQUIRED_ROUTES,
  SQL_INJECTION_CREDENTIALS,
  WRONG_PASSWORD,
} from '@data/login.data';
import { Messages } from '@data/messages.data';
import { buildUser } from '@data/users.data';
import { test } from '@pages/base-page';
import { knownBug } from '@utilities/known-bug';

test.describe('Login', { tag: ['@regression', '@login'] }, () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test.describe('valid credentials', () => {
    test(
      'LG-01: should login with the Login button',
      { tag: ['@smoke', '@TC_LOGIN_001'] },
      async ({ loginPage, accountPage, registeredUser }) => {
        await loginPage.login(registeredUser);
        await accountPage.verifyAccountPageDisplayed();
      },
    );

    test('LG-02: should login with the Enter key', async ({
      loginPage,
      accountPage,
      registeredUser,
    }) => {
      await loginPage.fillCredentials(registeredUser);
      await loginPage.submitWithEnter();
      await accountPage.verifyAccountPageDisplayed();
    });

    test('LG-03: should ignore letter case in the email', async ({
      loginPage,
      accountPage,
      registeredUser,
    }) => {
      await loginPage.login({
        email: registeredUser.email.toUpperCase(),
        password: registeredUser.password,
      });
      await accountPage.verifyAccountPageDisplayed();
    });
  });

  test.describe('invalid credentials', () => {
    for (const { id, csvId, title, credentials } of INVALID_LOGIN_CASES) {
      test(
        `${id}: should reject ${title}`,
        { tag: csvId ?? [] },
        async ({ loginPage, registeredUser }) => {
          await loginPage.login(credentials(registeredUser));
          await loginPage.verifyLoginError();
          await loginPage.verifyLoginPageDisplayed();
        },
      );
    }
  });

  test.describe('user journey', () => {
    test('LG-10: should login from the header after a failed attempt', async ({
      homePage,
      commonPage,
      loginPage,
      accountPage,
      registeredUser,
    }) => {
      await homePage.open();
      await commonPage.openMyAccountFromHeader();
      await loginPage.verifyLoginPageDisplayed();
      await loginPage.login({ email: registeredUser.email, password: WRONG_PASSWORD });
      await loginPage.verifyLoginError();
      await loginPage.login(registeredUser);
      await accountPage.verifyAccountPageDisplayed();
    });
  });

  test.describe('session', () => {
    test(
      'LG-11: should require login again after logout',
      { tag: '@TC_LOGIN_002' },
      async ({ loginPage, commonPage, accountPage, registeredUser }) => {
        await loginPage.login(registeredUser);
        await accountPage.verifyAccountPageDisplayed();
        // Account pages need the customer token, so reopen the exact URL used while logged in.
        const accountUrl = commonPage.currentUrl();
        await accountPage.logout();
        await accountPage.verifyLoggedOut();
        await commonPage.goto(accountUrl);
        await loginPage.verifyLoginPageDisplayed();
      },
    );

    test('LG-12: should redirect a guest from My Account to Login', async ({
      loginPage,
      accountPage,
    }) => {
      await accountPage.open();
      await loginPage.verifyLoginPageDisplayed();
    });
  });

  test.describe('form and links', () => {
    test('LG-13: should mask the password', async ({ loginPage }) => {
      await loginPage.verifyPasswordMasked();
    });

    test('LG-14: should open Forgotten Password page', async ({ loginPage }) => {
      await loginPage.clickForgottenPassword();
      await loginPage.verifyForgottenPasswordPageDisplayed();
    });

    test('LG-15: should open Register page for a new customer', async ({
      loginPage,
      registerPage,
    }) => {
      await loginPage.clickNewCustomerContinue();
      await registerPage.verifyRegisterPageDisplayed();
    });
  });

  test.describe('security', () => {
    test(
      'LG-16: should lock the account after too many failed attempts',
      { tag: '@TC_LOGIN_006' },
      async ({ loginPage, newUser }) => {
        for (let attempt = 1; attempt <= LOGIN_ATTEMPT_LIMIT; attempt++) {
          await loginPage.open();
          await loginPage.login({ email: newUser.email, password: WRONG_PASSWORD });
          await loginPage.verifyLoginError();
        }
        await loginPage.open();
        await loginPage.login(newUser);
        await loginPage.verifyLoginError(Messages.LOGIN_LOCKED);
      },
    );

    test(
      'LG-17: should reject SQL injection in the login form',
      { tag: '@TC_LOGIN_007' },
      async ({ loginPage }) => {
        await loginPage.login(SQL_INJECTION_CREDENTIALS);
        await loginPage.verifyLoginError();
        await loginPage.verifyLoginPageDisplayed();
      },
    );

    test(
      'LG-18: should not show the account after logout and Back',
      { tag: '@TC_LOGIN_008' },
      async ({ loginPage, accountPage, commonPage, registeredUser }) => {
        await loginPage.login(registeredUser);
        await accountPage.verifyAccountPageDisplayed();
        await accountPage.logout();
        await accountPage.verifyLoggedOut();
        await commonPage.goBack();
        await commonPage.reload();
        await loginPage.verifyLoginPageDisplayed();
      },
    );

    test(
      'LG-19: should redirect a guest from every account page to Login',
      { tag: '@TC_LOGIN_009' },
      async ({ loginPage, commonPage }) => {
        for (const route of LOGIN_REQUIRED_ROUTES) {
          await commonPage.goto(route);
          await loginPage.verifyLoginPageDisplayed();
        }
      },
    );
  });

  test.describe('forgotten password', () => {
    // Receiving the email itself needs a real mailbox and stays a manual check.
    test(
      'LG-20: should confirm that the reset email was sent',
      {
        tag: '@TC_LOGIN_010',
      },
      async ({ forgottenPasswordPage, newUser }) => {
        await forgottenPasswordPage.open();
        await forgottenPasswordPage.requestReset(newUser.email);
        knownBug('The message shows the raw text key "text_success"');
        await forgottenPasswordPage.verifyResetEmailSent();
      },
    );

    test(
      'LG-21: should not reveal that an email is not registered',
      {
        tag: '@TC_LOGIN_011',
      },
      async ({ forgottenPasswordPage }) => {
        await forgottenPasswordPage.open();
        await forgottenPasswordPage.requestReset(buildUser().email);
        knownBug('The error reveals that the email is not registered');
        await forgottenPasswordPage.verifyResetEmailSent();
      },
    );
  });
});
