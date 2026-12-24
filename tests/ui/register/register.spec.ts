import {
  ACCEPTED_NAMES,
  ACCEPTED_PASSWORDS,
  INVALID_EMAILS,
  REJECTED_NAME,
  REJECTED_PASSWORDS,
} from '@data/register.data';
import { buildUser } from '@data/users.data';
import { test } from '@pages/base-page';

test.describe('Register', { tag: ['@regression', '@register'] }, () => {
  test.beforeEach(async ({ registerPage }) => {
    await registerPage.open();
  });

  test(
    'RG-01: should create an account and log in',
    { tag: ['@smoke', '@TC_REG_001'] },
    async ({ registerPage, commonPage, accountPage }) => {
      await registerPage.submitRegistration(buildUser());
      await registerPage.verifyAccountCreated();
      await commonPage.clickContinue();
      await accountPage.verifyAccountPageDisplayed();
    },
  );

  test(
    'RG-02: should save the newsletter subscription',
    { tag: '@TC_REG_002' },
    async ({ registerPage, commonPage, accountPage }) => {
      await registerPage.fillForm(buildUser());
      await registerPage.subscribeNewsletter();
      await registerPage.agreeToPrivacyPolicy();
      await registerPage.submit();
      await registerPage.verifyAccountCreated();
      await commonPage.clickContinue();
      await accountPage.openNewsletter();
      await accountPage.verifyNewsletterSubscribed();
    },
  );

  test(
    'RG-03: should show an error for every empty required field',
    { tag: '@TC_REG_003' },
    async ({ registerPage }) => {
      await registerPage.submit();
      await registerPage.verifyRequiredErrors();
    },
  );

  test(
    'RG-04: should reject malformed emails',
    { tag: '@TC_REG_004' },
    async ({ registerPage }) => {
      for (const email of INVALID_EMAILS) {
        await registerPage.submitRegistration({ ...buildUser(), email });
        await registerPage.verifyEmailFormatRejected();
      }
    },
  );

  test(
    'RG-05: should reject a registered email',
    { tag: '@TC_REG_005' },
    async ({ registerPage, registeredUser }) => {
      await registerPage.submitRegistration(registeredUser);
      await registerPage.verifyEmailAlreadyRegistered();
    },
  );

  test(
    'RG-06: should require agreement to the Privacy Policy',
    { tag: '@TC_REG_006' },
    async ({ registerPage }) => {
      await registerPage.fillForm(buildUser());
      await registerPage.submit();
      await registerPage.verifyPrivacyRequired();
      await registerPage.verifyRegisterPageDisplayed();
    },
  );

  test(
    'RG-07: should enforce the name length limits',
    { tag: '@TC_REG_007' },
    async ({ commonPage, registerPage }) => {
      await registerPage.submitRegistration({
        ...buildUser(),
        firstName: REJECTED_NAME,
        lastName: REJECTED_NAME,
      });
      await registerPage.verifyFirstNameError();
      await registerPage.verifyLastNameError();
      for (const name of ACCEPTED_NAMES) {
        await commonPage.startNewSession();
        await registerPage.open();
        await registerPage.submitRegistration({ ...buildUser(), firstName: name, lastName: name });
        await registerPage.verifyAccountCreated();
      }
    },
  );

  test(
    'RG-08: should enforce the password length limits',
    { tag: '@TC_REG_008' },
    async ({ commonPage, registerPage }) => {
      for (const password of REJECTED_PASSWORDS) {
        await registerPage.open();
        await registerPage.submitRegistration({ ...buildUser(), password });
        await registerPage.verifyPasswordError();
      }
      for (const password of ACCEPTED_PASSWORDS) {
        await commonPage.startNewSession();
        await registerPage.open();
        await registerPage.submitRegistration({ ...buildUser(), password });
        await registerPage.verifyAccountCreated();
      }
    },
  );

  test(
    'RG-09: should reject a registered email in another letter case',
    { tag: '@TC_REG_009' },
    async ({ registerPage, registeredUser }) => {
      await registerPage.submitRegistration({
        ...registeredUser,
        email: registeredUser.email.toUpperCase(),
      });
      await registerPage.verifyEmailAlreadyRegistered();
    },
  );

  test(
    'RG-10: should create one account when Continue is double clicked',
    { tag: '@TC_REG_010' },
    async ({ registerPage }) => {
      await registerPage.fillForm(buildUser());
      await registerPage.agreeToPrivacyPolicy();
      await registerPage.submitWithDoubleClick();
      await registerPage.verifyAccountCreated();
    },
  );
});
